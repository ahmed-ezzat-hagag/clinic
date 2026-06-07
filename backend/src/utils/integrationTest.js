const fetch = global.fetch || require('node-fetch');

const baseUrl = process.env.BASE_URL || 'http://localhost:5000/api/v1';

const request = async (path, options = {}) => {
  const res = await fetch(`${baseUrl}${path}`, options);
  const body = await res.text();
  return { status: res.status, body: body ? JSON.parse(body) : null };
};

(async () => {
  try {
    console.log('Running integration checks against', baseUrl);
    const health = await request('/health');
    console.log('Health:', health.status === 200 ? 'OK' : health.status);

    const doctors = await request('/doctors');
    console.log('Doctors:', doctors.status === 200 ? `${doctors.body.length} records` : doctors.status);

    const patients = await request('/patients');
    console.log('Patients:', patients.status === 200 ? `${patients.body.length} records` : patients.status);

    process.exit(0);
  } catch (error) {
    console.error('Integration test failed:', error.message);
    process.exit(1);
  }
})();
