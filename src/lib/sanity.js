// Sanity client configuration
import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const client = createClient({
  projectId: 'ldzd40p6', // Replace with your Sanity project ID
  dataset: 'production',
  apiVersion: '2023-05-03', // Use the latest API version
  useCdn: true, // Set to false if you want to ensure fresh content
});

// Helper function for Sanity image URLs
const builder = imageUrlBuilder(client);
export const urlFor = (source) => builder.image(source);

// Fetch all blog posts
export async function getAllPosts() {
  return await client.fetch(
    `*[_type == "post"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      excerpt,
      mainImage,
      publishedAt,
      "categories": categories[]->title,
      "author": author->name
    }`
  );
}

// Fetch a single blog post by slug
export async function getPost(slug) {
  return await client.fetch(
    `*[_type == "post" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      body,
      mainImage,
      publishedAt,
      "categories": categories[]->title,
      "author": author->name,
      "authorImage": author->image
    }`,
    { slug }
  );
}