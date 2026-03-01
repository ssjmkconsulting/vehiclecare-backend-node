const pool = require('../db/pool');

async function listVehicles() {
  const result = await pool.query('SELECT * FROM vehicles ORDER BY created_at DESC');
  return result.rows;
}

async function getVehicleById(id) {
  const result = await pool.query('SELECT * FROM vehicles WHERE id = $1', [id]);
  return result.rows[0] || null;
}

async function createVehicle(vehicle) {
  const { ownerName, make, model, plateNumber, year } = vehicle;

  const result = await pool.query(
    `INSERT INTO vehicles (owner_name, make, model, plate_number, year)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [ownerName, make, model, plateNumber, year || null]
  );

  return result.rows[0];
}

async function updateVehicle(id, vehicle) {
  const { ownerName, make, model, plateNumber, year } = vehicle;

  const result = await pool.query(
    `UPDATE vehicles
     SET owner_name = $1,
         make = $2,
         model = $3,
         plate_number = $4,
         year = $5,
         updated_at = NOW()
     WHERE id = $6
     RETURNING *`,
    [ownerName, make, model, plateNumber, year || null, id]
  );

  return result.rows[0] || null;
}

async function deleteVehicle(id) {
  const result = await pool.query('DELETE FROM vehicles WHERE id = $1 RETURNING id', [id]);
  return Boolean(result.rows[0]);
}

module.exports = {
  listVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle
};
