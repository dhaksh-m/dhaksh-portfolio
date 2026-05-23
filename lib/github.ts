export async function getGithubProjects() {
  const response = await fetch(
    "https://api.github.com/users/dhaksh-m/repos",
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch repositories");
  }

  const repos = await response.json();

  return repos
    .filter((repo: any) => !repo.fork)
    .sort(
      (a: any, b: any) =>
        new Date(b.updated_at).getTime() -
        new Date(a.updated_at).getTime()
    );
}