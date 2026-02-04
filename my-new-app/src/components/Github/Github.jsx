import React from "react";
import { useLoaderData } from "react-router-dom";

export const githubLoader = async () => {
  const response = await fetch("https://api.github.com/users/GhostDev1229");

  if (!response.ok) {
    throw new Error("Failed to fetch GitHub data");
  }

  return response.json();
};

function Github() {
  const data = useLoaderData();

  return (
    <div className="text-center m-4 bg-gray-800 text-white p-6 rounded-xl">
      <h2 className="text-3xl font-bold mb-4">GitHub Profile</h2>

      <img
        src={data.avatar_url}
        alt="GitHub Avatar"
        className="mx-auto rounded-full mb-4"
        width={200}
      />

      <p className="text-xl mb-2">{data.name}</p>
      <p className="text-sm mb-2">@{data.login}</p>
      <p className="text-lg mb-4">Followers: {data.followers}</p>

      <a
        href={data.html_url}
        target="_blank"
        rel="noreferrer"
        className="inline-block bg-white text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200"
      >
        View GitHub Profile
      </a>
    </div>
  );
}

export default Github;

  // const [data, setData] = useState({});

  // useEffect(() => {
  //   fetch("https://api.github.com/users/GhostDev1229")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       console.log(data);
  //       setData(data);
  //     });
  // }, []);


// “LinkedIn does not provide a public user API like GitHub.
// So instead of fetching data, we either redirect users to the LinkedIn profile or display static profile information using local assets or LinkedIn badges.”
// “LinkedIn APIs require OAuth approval and are restricted to partner apps. For personal portfolios, redirection or static embeds are the recommended approach.”