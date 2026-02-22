const { getFile, updateFile } = require('../lib/github');

const FILE_PATH = 'data/settings.json';

module.exports = async (req, res) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Verify authentication
  const authHeader = req.headers.authorization;
  const expectedAuth = `Bearer ${process.env.API_SECRET}`;
  
  if (!authHeader || authHeader !== expectedAuth) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    if (req.method === 'GET') {
      // Read settings
      const { content } = await getFile(FILE_PATH);
      
      if (!content) {
        // File doesn't exist, return null
        return res.status(404).json({ error: 'Settings not found' });
      }
      
      // Return content as-is (may be encrypted or plain JSON)
      return res.status(200).send(content);
      
    } else if (req.method === 'PUT') {
      // Update settings
      const { content } = req.body;
      
      if (!content) {
        return res.status(400).json({ error: 'Content is required' });
      }
      
      // Get current SHA
      const { sha } = await getFile(FILE_PATH);
      
      // Update file
      await updateFile(
        FILE_PATH,
        content,
        sha,
        `Update settings - ${new Date().toISOString()}`
      );
      
      return res.status(200).json({ success: true });
      
    } else {
      return res.status(405).json({ error: 'Method not allowed' });
    }
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ 
      error: error.message || 'Internal server error' 
    });
  }
};
