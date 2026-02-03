

// -----------------------------
// GET ALL POSTS
// -----------------------------
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find();

    return res.status(200).json({
      success: true,
      data: { posts }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch posts",
      error: error.message
    });
  }
};

// -----------------------------
// GET POST BY ID
// -----------------------------
const getPostById = async (req, res) => {
  try {
    const { postId } = req.params;
    const post = await Post.findById(postId);

    return res.status(200).json({
      success: true,
      data: { post }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch post",
      error: error.message
    });
  }
};

module.exports = {
  getAllPosts,
  getPostById,
};
