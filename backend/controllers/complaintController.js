const pool = require('../config/db');

const submitComplaint = async (req, res) => {
  const { title, description, category, location, is_anonymous } = req.body;
  const user_id = req.user.id;
  const image_url = req.file ? req.file.path : null;

  try {
    const newComplaint = await pool.query(
      'INSERT INTO complaints (user_id, title, description, category, location, image_url, is_anonymous) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [user_id, title, description, category, location, image_url, is_anonymous || false]
    );

    res.status(201).json({
      message: 'Complaint submitted successfully',
      complaint: newComplaint.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllComplaints = async (req, res) => {
  try {
    const complaints = await pool.query(
      `SELECT complaints.*, users.name as user_name 
       FROM complaints 
       LEFT JOIN users ON complaints.user_id = users.id 
       ORDER BY complaints.created_at DESC`
    );
    res.status(200).json(complaints.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getUserComplaints = async (req, res) => {
  const user_id = req.user.id;

  try {
    const complaints = await pool.query(
      'SELECT * FROM complaints WHERE user_id = $1 ORDER BY created_at DESC',
      [user_id]
    );
    res.status(200).json(complaints.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getComplaintById = async (req, res) => {
  const { id } = req.params;

  try {
    const complaint = await pool.query(
      `SELECT complaints.*, users.name as user_name,
       assignments.officer_id,
       users2.name as officer_name,
       resolutions.completion_image,
       resolutions.notes as resolution_notes
       FROM complaints
       LEFT JOIN users ON complaints.user_id = users.id
       LEFT JOIN assignments ON complaints.id = assignments.complaint_id
       LEFT JOIN users as users2 ON assignments.officer_id = users2.id
       LEFT JOIN resolutions ON complaints.id = resolutions.complaint_id
       WHERE complaints.id = $1`,
      [id]
    );

    if (complaint.rows.length === 0) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.status(200).json(complaint.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const assignOfficer = async (req, res) => {
  const { complaint_id, officer_id } = req.body;
  const admin_id = req.user.id;

  try {
    await pool.query(
      'INSERT INTO assignments (complaint_id, officer_id, assigned_by) VALUES ($1, $2, $3)',
      [complaint_id, officer_id, admin_id]
    );

    await pool.query(
      'UPDATE complaints SET status = $1 WHERE id = $2',
      ['assigned', complaint_id]
    );

    res.status(200).json({ message: 'Officer assigned successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateComplaintStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    await pool.query(
      'UPDATE complaints SET status = $1 WHERE id = $2',
      [status, id]
    );

    res.status(200).json({ message: 'Status updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const verifyComplaint = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      'UPDATE complaints SET status = $1 WHERE id = $2',
      ['completed', id]
    );

    res.status(200).json({ message:'Complaint verified and completed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getOfficers = async (req, res) => {
  try {
    const officers = await pool.query(
      'SELECT id, name, email, officer_type FROM users WHERE role = $1',
      ['officer']
    );
    res.status(200).json(officers.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  submitComplaint,
  getAllComplaints,
  getUserComplaints,
  getComplaintById,
  assignOfficer,
  updateComplaintStatus,
  verifyComplaint,
  getOfficers,
};