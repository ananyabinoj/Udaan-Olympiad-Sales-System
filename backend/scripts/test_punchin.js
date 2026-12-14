import axios from 'axios';

const testPunchIn = async () => {
  try {
    const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'ramon@intellect.com',
      password: 'ramon123'
    });
    
    const { token, employee } = loginRes.data;
    console.log('Login successful for:', employee.name);
    
    const punchRes = await axios.post('http://localhost:5000/api/attendance/punchin', {
      employeeId: employee.id,
      latitude: 18.5204,
      longitude: 73.8567
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    console.log('Punch in status:', punchRes.status);
    console.log('Punch in data:', punchRes.data);
    
  } catch (err) {
    if (err.response) {
      console.log('Error Status:', err.response.status);
      console.log('Error Data:', err.response.data);
    } else {
      console.error(err.message);
    }
  }
};

testPunchIn();
