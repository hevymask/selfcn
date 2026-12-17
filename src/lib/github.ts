import { Octokit, RequestError } from "octokit"

const octokit = new Octokit()

export type GetGithubDataReq = {
  owner: string;
  repo: string;
  path: string
}

export type GetGithubDataRes = Promise<
  { type: 'network-error', code: number } |
  { type: 'file'; content: string } |
  { type: 'other' }
>

export const getGithubData = async ({ owner, repo, path }: GetGithubDataReq): GetGithubDataRes => {
  let data
  try {
    ({ data } = await octokit.rest.repos.getContent({ owner, repo, path }))
  } catch (error) {
    // Case network error
    if (error instanceof RequestError) {
      return { type: 'network-error', code: error.status}
    }

    // Other error
    throw error
  }

  // Case file
  if (!Array.isArray(data) && data.type === 'file') {
    const content = Buffer.from(data.content, "base64").toString("utf-8")
    return { type: 'file', content }
  }

  // Case other
  return { type: 'other' }
}
