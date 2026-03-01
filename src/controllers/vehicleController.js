const repository = require('../repositories/vehicleRepository');

function validatePayload(payload) {
  const required = ['ownerName', 'make', 'model', 'plateNumber'];
  const missing = required.filter((field) => !payload[field]);

  if (missing.length) {
    return `Missing fields: ${missing.join(', ')}`;
  }

  return null;
}

async function listVehicles(_req, res, next) {
  try {
    const vehicles = await repository.listVehicles();
    res.json(vehicles);
  } catch (error) {
    next(error);
  }
}

async function getVehicleById(req, res, next) {
  try {
    const vehicle = await repository.getVehicleById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    return res.json(vehicle);
  } catch (error) {
    return next(error);
  }
}

async function createVehicle(req, res, next) {
  try {
    const validationError = validatePayload(req.body);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const created = await repository.createVehicle(req.body);
    return res.status(201).json(created);
  } catch (error) {
    return next(error);
  }
}

async function updateVehicle(req, res, next) {
  try {
    const validationError = validatePayload(req.body);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const updated = await repository.updateVehicle(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    return res.json(updated);
  } catch (error) {
    return next(error);
  }
}

async function deleteVehicle(req, res, next) {
  try {
    const deleted = await repository.deleteVehicle(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  listVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle
};
