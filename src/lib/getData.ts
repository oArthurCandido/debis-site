import type { VideosType, AudiosType } from "../types/app";

// const YOUTUBE_API_KEY = 'AIzaSyBO850b21HrR4vTn2yBtiVZL7eP7fDmv64';

// export const getPlaylist = async () => {
//   const res = await fetch(
//     `https://youtube.googleapis.com/youtube/v3/playlistItems?part=contentDetails&playlistId=PLg8eiO5qQ3wpRkXKMb2gXUbRmWFAqzKj2&key=${YOUTUBE_API_KEY}`
//   );
//   const data = await res.json();
//   return data;
// };

// export const getVideosData = async (tag: string): Promise<VideosType> => {
//   const playlist = await getPlaylist();
//   const items = playlist.items;
//   const videosIds = items.map((item: any) => item.contentDetails.videoId);
//   const fetchUrlWithIds = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet&id=${videosIds.join(
//     "&id="
//   )}&key=${YOUTUBE_API_KEY}`;
//   const res = await fetch(fetchUrlWithIds);
//   const data = await res.json();
// //   const filteredData = data.items.filter((item: any) =>
// //     item.snippet.tags?.includes(tag)
// //   );

//   return data.items;
// };

const videosUrl =
  // "https://pb21nb4q.api.sanity.io/v2025-03-04/data/query/production?query=*%5B_type+%3D%3D+%22video%22%5D%7B%0A++title%2C%0A++description%2C%0A++url%2C%0A++%22thumbnailUrl%22%3A+thumbnail.asset-%3Eurl%0A%7D";
  "https://pb21nb4q.api.sanity.io/v2025-03-16/data/query/production?query=*%5B_type+%3D%3D+%22video%22%5D+%7C+order%28orderRank+asc%29+%0A%7B+title%2C+description%2C+url%2C+%22thumbnailUrl%22%3A+thumbnail.asset-%3Eurl%7D%0A"

export const getVideosData = async (): Promise<VideosType> => {
  const res = await fetch(videosUrl);
  const data = await res.json();
  return data.result;
};

const audiosUrl =
  // "https://pb21nb4q.api.sanity.io/v2025-03-06/data/query/production?query=*%5B_type+%3D%3D+%22audio%22%5D%7B%0A++title%2C%0A++description%2C%0A++%22audio%22%3A+audio.asset-%3Eurl%2C%0A++%22thumbnail%22%3A+thumbnail.asset-%3Eurl%2C%0A++++category%2C%0A++++duration%2C%0A++++position%0A%7D";
  "https://pb21nb4q.api.sanity.io/v2025-03-16/data/query/production?query=*%5B_type+%3D%3D+%22audio%22%5D+%7C+order%28orderRank+asc%29+%0A%7B+title%2C+description%2C+url%2C+%22audio%22%3A+audio.asset-%3Eurl%2C+%22thumbnail%22%3A+thumbnail.asset-%3Eurl%2C+category%2C+duration%7D%0A";

export const getAudiosData = async (): Promise<AudiosType> => {
  const res = await fetch(audiosUrl);
  const data = await res.json();
  return data.result;
};


const testimonialsUrl =
  "https://pb21nb4q.api.sanity.io/v2025-03-16/data/query/production?query=*%5B_type+%3D%3D+%22testimonial%22%5D+%7C+order%28orderRank+asc%29+%0A%7BauthorName%2C+authorTitle%2C+authorCompany%2C+%22authorImage%22%3A+authorImage.asset-%3Eurl%2C+text%7D%0A";

export const getTestimonialsData = async () => {
  const res = await fetch(testimonialsUrl);
  const data = await res.json();
  return data.result;
};