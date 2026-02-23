import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    const res = await api.get('/invoices');
    setInvoices(res.data);
  };

  const handlePay = async (id) => {
    try {
      await api.put(`/invoices/${id}/pay`);
      fetchInvoices();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Invoices</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Invoice #</th>
            <th>Job Description</th>
            <th>Issue Date</th>
            <th>Due Date</th>
            <th>Total Amount</th>
            <th>Paid</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map(inv => (
            <tr key={inv.id}>
              <td>{inv.id}</td>
              <td>{inv.invoiceNumber}</td>
              <td>{inv.job?.description}</td>
              <td>{inv.issueDate}</td>
              <td>{inv.dueDate}</td>
              <td>${inv.totalAmount?.toFixed(2)}</td>
              <td>{inv.paid ? 'Yes' : 'No'}</td>
              <td>
                {!inv.paid && (
                  <button className="btn btn-sm btn-success" onClick={() => handlePay(inv.id)}>
                    Mark Paid
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}