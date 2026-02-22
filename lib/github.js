const { Octokit } = require('@octokit/rest');

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN
});

const OWNER = process.env.GITHUB_OWNER || 'Davix81';
const REPO = process.env.GITHUB_REPO || 'expenses-data';
const BRANCH = process.env.GITHUB_BRANCH || 'main';

/**
 * Get file content from GitHub
 */
async function getFile(path) {
  try {
    const { data } = await octokit.repos.getContent({
      owner: OWNER,
      repo: REPO,
      path: path,
      ref: BRANCH
    });
    
    const content = Buffer.from(data.content, 'base64').toString('utf8');
    return {
      content: content,
      sha: data.sha
    };
  } catch (error) {
    if (error.status === 404) {
      return { content: null, sha: null };
    }
    throw error;
  }
}

/**
 * Update or create file in GitHub
 */
async function updateFile(path, content, sha, message) {
  const contentBase64 = Buffer.from(content).toString('base64');
  
  const params = {
    owner: OWNER,
    repo: REPO,
    path: path,
    message: message,
    content: contentBase64,
    branch: BRANCH
  };
  
  if (sha) {
    params.sha = sha;
  }
  
  const { data } = await octokit.repos.createOrUpdateFileContents(params);
  return data;
}

module.exports = { getFile, updateFile };
