import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { UserCheck } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import { mockUsers, mockBookings } from '../../utils/mockData';

export default function AdminUsers() {
  const tableData = useMemo(() => {
    return mockUsers.map((user) => {
      const bookingCount = mockBookings.filter((b) => b.email === user.email).length;
      const confirmedBookings = mockBookings.filter(
        (b) => b.email === user.email && b.status === 'confirmed'
      ).length;
      return { ...user, bookingCount, confirmedBookings };
    });
  }, []);

  const columns = [
    { accessor: 'id', header: 'ID' },
    { accessor: 'name', header: 'Name' },
    { accessor: 'email', header: 'Email' },
    { accessor: 'username', header: 'Username' },
    { accessor: 'createdAt', header: 'Registered' },
    { accessor: 'bookingCount', header: 'Bookings' },
    { accessor: 'confirmedBookings', header: 'Confirmed' },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <UserCheck size={28} className="text-cyan" />
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-white">Registered Users</h1>
          <p className="text-gray-400 text-sm mt-1">View all registered users on the platform</p>
        </div>
      </div>

      <motion.div
        className="glass rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <DataTable
          columns={columns}
          data={tableData}
          pageSize={10}
          searchPlaceholder="Search by name, email, or username..."
        />
      </motion.div>
    </div>
  );
}
