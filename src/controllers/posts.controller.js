const getAllPosts = (req, res) => {

  res.status(200)

    .json({
      message: "Hello World"
    });
};

module.exports = {
  getAllPosts
};