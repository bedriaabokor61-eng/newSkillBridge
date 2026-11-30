
import Job from "../models/job.model.js";

export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find();

    return res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};