import { promises as fs } from "fs";
import path from "path";

interface Post {
  id: number;
  topic: string;
  title: string;
  body: string;
  keywords: string[];
  scheduledDate: string;
}

export async function POST(request: Request) {
  const auth = request.headers.get("authorization") ?? "";
  if (auth !== `Bearer ${process.env.API_BEARER_TOKEN}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const postsPath = path.join(process.cwd(), "linkedin-posts", "posts.json");
  const posts: Post[] = JSON.parse(await fs.readFile(postsPath, "utf-8"));

  const today = new Date().toISOString().slice(0, 10);
  const post = posts.find((p) => p.scheduledDate === today);

  if (!post) {
    return Response.json({ message: "nothing to publish today" });
  }

  const imageUrl = await fetchUnsplashImage(post.keywords[0]);
  await publishToLinkedIn(post, imageUrl);

  return Response.json({ published: post.id, title: post.title });
}

async function fetchUnsplashImage(query: string): Promise<string | null> {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  if (!key) return null;

  const res = await fetch(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape&client_id=${key}`
  );
  if (!res.ok) return null;

  const data = await res.json();
  return data.results?.[0]?.urls?.regular ?? null;
}

async function publishToLinkedIn(post: Post, imageUrl: string | null) {
  const token = process.env.LINKEDIN_ACCESS_TOKEN!;
  const author = process.env.LINKEDIN_AUTHOR_URN!;

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    "X-Restli-Protocol-Version": "2.0.0",
  };

  let mediaAsset: string | null = null;

  if (imageUrl) {
    mediaAsset = await uploadLinkedInImage(imageUrl, author, headers);
  }

  const body = buildUgcPost(author, post, mediaAsset);

  const res = await fetch("https://api.linkedin.com/v2/ugcPosts", {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`LinkedIn post failed: ${res.status} ${err}`);
  }
}

async function uploadLinkedInImage(
  imageUrl: string,
  author: string,
  headers: Record<string, string>
): Promise<string | null> {
  const registerRes = await fetch("https://api.linkedin.com/v2/assets?action=registerUpload", {
    method: "POST",
    headers,
    body: JSON.stringify({
      registerUploadRequest: {
        recipes: ["urn:li:digitalmediaRecipe:feedshare-image"],
        owner: author,
        serviceRelationships: [
          { relationshipType: "OWNER", identifier: "urn:li:userGeneratedContent" },
        ],
      },
    }),
  });

  if (!registerRes.ok) return null;
  const { value } = await registerRes.json();
  const uploadUrl: string =
    value.uploadMechanism["com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest"].uploadUrl;
  const asset: string = value.asset;

  const imgRes = await fetch(imageUrl);
  if (!imgRes.ok) return null;
  const imgBuffer = await imgRes.arrayBuffer();

  const uploadRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: { Authorization: headers.Authorization, "Content-Type": "image/jpeg" },
    body: imgBuffer,
  });

  return uploadRes.ok ? asset : null;
}

function buildUgcPost(author: string, post: Post, mediaAsset: string | null) {
  const text = `${post.title}\n\n${post.body}`;

  if (mediaAsset) {
    return {
      author,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: { text },
          shareMediaCategory: "IMAGE",
          media: [
            {
              status: "READY",
              media: mediaAsset,
              title: { text: post.title },
            },
          ],
        },
      },
      visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" },
    };
  }

  return {
    author,
    lifecycleState: "PUBLISHED",
    specificContent: {
      "com.linkedin.ugc.ShareContent": {
        shareCommentary: { text },
        shareMediaCategory: "NONE",
      },
    },
    visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" },
  };
}
