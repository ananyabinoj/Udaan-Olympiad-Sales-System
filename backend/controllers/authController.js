import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import Employee from '../models/Employee.js';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key_12345';

const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: '30d' });
};

export const register = async (req, res) => {
  try {
    const { name, email, password, role, assignedRegion } = req.body;

    // Check if user exists
    const userExists = await Employee.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const employee = await Employee.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'field_employee',
      assignedRegion,
    });

    if (employee) {
      res.status(201).json({
        message: 'Registration successful',
        employee: {
          id: employee._id,
          name: employee.name,
          email: employee.email,
          role: employee.role,
          assignedRegion: employee.assignedRegion,
        },
        token: generateToken(employee._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const employee = await Employee.findOne({ email });

    if (employee && (await bcrypt.compare(password, employee.password))) {
      res.status(200).json({
        message: 'Login successful',
        employee: {
          id: employee._id,
          name: employee.name,
          email: employee.email,
          role: employee.role,
          assignedRegion: employee.assignedRegion,
        },
        token: generateToken(employee._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
};

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const employee = await Employee.findOne({ email });

    if (employee && employee.role === 'admin' && (await bcrypt.compare(password, employee.password))) {
      res.status(200).json({
        message: 'Admin login successful',
        employee: {
          id: employee._id,
          name: employee.name,
          email: employee.email,
          role: employee.role,
        },
        token: generateToken(employee._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid admin credentials or unauthorized' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error in admin login', error: error.message });
  }
};
