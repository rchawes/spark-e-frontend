import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [electricians, setElectricians] = useState([]);
  const [form, setForm] = useState({
    description: '',
    scheduledDate: '',
    status: 'SCHEDULED',
    customerId: '',
    electricianId: ''
  });

  // Fetch jobs, customers, electricians on mount
  useEffect(() => {
    fetchJobs();
    fetchCustomers();
    fetchElectricians();
  }, []);

  const fetchJobs = async () => {
    const res = await api.get('/jobs');
    setJobs(res.data);
  };

  const fetchCustomers = async () => {
    const res = await api.get('/customers');
    setCustomers(res.data);
  };

  const fetchElectricians = async () => {
    const res = await api.get('/electricians');
    setElectricians(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Build the job object as expected by backend
    const newJob = {
      description: form.description,
      scheduledDate: form.scheduledDate,
      status: form.status,
      customer: { id: parseInt(form.customerId) },
      electrician: { id: parseInt(form.electricianId) }
    };
    try {
      await api.post('/jobs', newJob);
      // Reset form and refresh list
      setForm({ description: '', scheduledDate: '', status: 'SCHEDULED', customerId: '', electricianId: '' });
      fetchJobs();
    } catch (err) {
      console.error('Error adding job:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this job?')) {
      await api.delete(`/jobs/${id}`);
      fetchJobs();
    }
  };

  // Helper to get customer name by ID
  const getCustomerName = (id) => {
    const c = customers.find(c => c.id === id);
    return c ? `${c.firstName} ${c.lastName}` : 'Unknown';
  };

  const getElectricianName = (id) => {
    const e = electricians.find(e => e.id === id);
    return e ? e.name : 'Unknown';
  };

  return (
    <div className="container mt-4">
      <h2>Jobs</h2>

      {/* Add Job Form */}
      <form onSubmit={handleSubmit} className="row g-3 mb-4">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-2">
          <input
            type="datetime-local"
            className="form-control"
            name="scheduledDate"
            value={form.scheduledDate}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-2">
          <select className="form-select" name="status" value={form.status} onChange={handleChange}>
            <option value="SCHEDULED">Scheduled</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
            <option value="INVOICED">Invoiced</option>
          </select>
        </div>
        <div className="col-md-2">
          <select className="form-select" name="customerId" value={form.customerId} onChange={handleChange} required>
            <option value="">Select Customer</option>
            {customers.map(c => (
              <option key={c.id} value={c.id}>{c.firstName} {c.lastName}</option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <select className="form-select" name="electricianId" value={form.electricianId} onChange={handleChange} required>
            <option value="">Select Electrician</option>
            {electricians.map(e => (
              <option key={e.id} value={e.id}>{e.name}</option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <button type="submit" className="btn btn-primary">Add Job</button>
        </div>
      </form>

      {/* Jobs Table */}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Description</th>
            <th>Scheduled</th>
            <th>Status</th>
            <th>Customer</th>
            <th>Electrician</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map(job => (
            <tr key={job.id}>
              <td>{job.id}</td>
              <td>{job.description}</td>
              <td>{new Date(job.scheduledDate).toLocaleString()}</td>
              <td>{job.status}</td>
              <td>{job.customer ? `${job.customer.firstName} ${job.customer.lastName}` : ''}</td>
              <td>{job.electrician ? job.electrician.name : ''}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(job.id)}>Delete</button>
                {/* Add edit/invoice generation later */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}