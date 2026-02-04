import { useEffect, useState } from "react";

const GITHUB_USERNAME = "GhostDev1229"; // your GitHub username

function Footer() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left */}
        <p className="text-sm">
          © {new Date().getFullYear()} Jinay Shah. All rights reserved.
        </p>

        {/* Center */}
        {profile && (
          <div className="flex items-center gap-4">
            <img
              src={profile.avatar_url}
              alt="GitHub Avatar"
              className="w-10 h-10 rounded-full border border-gray-600"
            />

            <div className="text-sm">
              <p className="font-semibold">{profile.name || profile.login}</p>
              <p className="text-gray-400">
                Repos: {profile.public_repos} • Followers: {profile.followers}
              </p>
            </div>
          </div>
        )}

        {/* Right */}
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-blue-400 hover:text-blue-500 transition"
        >
          Visit GitHub →
        </a>
      </div>
    </footer>
  );
}

export default Footer;
