
import axios from "axios";

export async function GET() {
  const cloud_name = process.env.CLOUDINARY_CLOUD_NAME;
  const api_key = process.env.CLOUDINARY_API_KEY;
  const api_secret = process.env.CLOUDINARY_API_SECRET;

  // Check Cloudinary configuration
  if (!cloud_name || !api_key || !api_secret) {
    console.error("Missing Cloudinary environment variables");

    return Response.json(
      { error: "Cloudinary configuration is missing." },
      { status: 500 }
    );
  }

  try {
    const url = `https://api.cloudinary.com/v1_1/${cloud_name}/resources/search`;

    const response = await axios.get(url, {
      auth: {
        username: api_key,
        password: api_secret,
      },
      params: {
        expression: 'asset_folder="event_photos" AND resource_type:image',
        max_results: 100,
      },
    });

    const images = response.data.resources.map(
      (img) => img.secure_url
    );

    return Response.json(images);

  } catch (error) {
    console.error(
      "Cloudinary API error:",
      error.response?.data || error.message
    );

    return Response.json(
      { error: "Failed to fetch event images." },
      { status: 500 }
    );
  }
}
