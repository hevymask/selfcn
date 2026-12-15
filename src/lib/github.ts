import { Octokit, RequestError } from "octokit"

const octokit = new Octokit()

export const getGithubFile = async ({ owner, repo, path }: {
  owner: string;
  repo: string;
  path: string
}): Promise<
  { type: 'notfound' } |
  { type: 'file'; content: string } |
  { type: 'dir'; files: { path: string; name: string }[] } |
  { type: 'other' }
> => {
  let data

  try {
    ({ data } = await octokit.rest.repos.getContent({ owner, repo, path }))
  } catch (error) {
    if (error instanceof RequestError && error.status === 404) {
      return { type: 'notfound' }
    }

    // Other error...
    throw error
  }

  // Case file
  if (!Array.isArray(data) && data.type === 'file') {
    const content = Buffer.from(data.content, "base64").toString("utf-8")
    return { type: 'file', content }
  }

  // Case directory
  if (Array.isArray(data)) {
    return {
      type: 'dir',
      files: data.map(({ type, path, name }) => ({ type, path, name }))
    }
  }

  // Case other
  return { type: 'other' }
}
