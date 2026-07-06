const pool = require('../config/db');

const getAssignedComplaints = async (req, res) => {
  const officer_id = req.user.id;

  try {
    const complaints = await pool.query(
      `SELECT complaints.*, assignments.assigned_at
       FROM complaints
       INNER JOIN assignments ON complaints.id = assignments.complaint_id
       WHERE assignments.officer_id = $1
       ORDER BY assignments.assigned_at DESC`,
      [officer_id]
    );

    res.status(200).json(complaints.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const startWorking = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      'UPDATE complaints SET status = $1 WHERE id = $2',
      ['progress', id]
    );

    res.status(200).json({ message: 'Status updated to in progress' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const completeWork = async (req, res) => {
  const { id } = req.params;
  const officer_id = req.user.id;
  const { notes } = req.body;
  const completion_image = req.file ? req.file.path : null;

  try {
    const existingResolution = await pool.query(
      'SELECT * FROM resolutions WHERE complaint_id = $1',
      [id]
    );

    if (existingResolution.rows.length > 0) {
      await pool.query(
        'UPDATE resolutions SET completion_image = $1, notes = $2, completed_at = CURRENT_TIMESTAMP WHERE complaint_id = $3',
        [completion_image, notes, id]
      );
    } else {
      await pool.query(
        'INSERT INTO resolutions (complaint_id, officer_id, completion_image, notes) VALUES ($1, $2, $3, $4)',
        [id, officer_id, completion_image, notes]
      );
    }

    await pool.query(
      'UPDATE complaints SET status = $1 WHERE id = $2',
      ['pending_verification', id]
    );

    res.status(200).json({ message: 'Work completed, waiting for admin verification' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAssignedComplaints,
  startWorking,
  completeWork,
};