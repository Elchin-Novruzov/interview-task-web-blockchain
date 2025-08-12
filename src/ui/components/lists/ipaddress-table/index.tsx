import React, { useMemo } from 'react';
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import ServerCell from './server-cell';
import StatusCell from './status-cell';
import ManageCell from './manage-cell';
import { TrafficTableContainer } from './styled';
import { StatusType } from '../../../../types/status.module';
import StatusContext from '../../common/status';

interface Server {
  id: number;
  ipaddress: string;
  location: string;
  dateAllocated: string;
  status: StatusType;
  assignedTo: {
    serverAddress: string;
    serverType: string;
  };
  manage: boolean;
}

const columnsMin: GridColDef<Server>[] = [
  { field: 'ipaddress', headerName: 'IP Address', width: 100, flex: 1 },
  { field: 'location', headerName: 'Location', width: 70, flex: 1 },
  { field: 'dateAllocated', headerName: 'Date Allocated', width: 110, flex: 1 },
  {
    field: 'status',
    headerName: 'Status',
    width: 70,
    renderCell: (params: GridRenderCellParams<Server>) => (
      <StatusContext
        status={params.value as StatusType}
        label={
          params.value === StatusType.assigned
            ? 'Assigned'
            : params.value === StatusType.unassigned
            ? 'Unassigned'
            : params.value === StatusType.provisioning
            ? 'Provisioning...'
            : params.value === StatusType.error
            ? 'Failed'
            : 'Failed'
        }
      />
    ),
    flex: 1,
  },
  {
    field: 'assignedTo',
    headerName: 'Assigned To',
    width: 100,
    renderCell: (params: GridRenderCellParams<Server>) => (
      <ServerCell
        serverAddress={params.value.serverAddress as string}
        serverType={params.value.serverType as string}
      />
    ),
    flex: 1,
  },
  {
    field: 'manage',
    headerName: 'Actions',
    width: 110,
    flex: 1,
    renderCell: (params: GridRenderCellParams<Server>) => (
      <ManageCell status={params.value as boolean} />
    ),
  },
];

const rowsMin: Server[] = [
  {
    id: 1,
    ipaddress: '192.168.1.1',
    location: 'Phoenix',
    dateAllocated: '17 Oct, 2022',
    status: StatusType.active,
    assignedTo: { serverAddress: '192.168.1.1', serverType: 'd1.c1.large' },
    manage: true,
  },
  {
    id: 2,
    ipaddress: '10.0.0.1',
    location: 'Denver',
    dateAllocated: '21 Nov, 2022',
    status: StatusType.provisioning,
    assignedTo: { serverAddress: '10.0.0.1', serverType: 'd1.c1.medium' },
    manage: true,
  },
  {
    id: 3,
    ipaddress: '172.16.0.1',
    location: 'Austin',
    dateAllocated: '05 Jan, 2023',
    status: StatusType.active,
    assignedTo: { serverAddress: '172.16.0.1', serverType: 'd1.c1.small' },
    manage: true,
  },
  {
    id: 4,
    ipaddress: '192.168.0.101',
    location: 'Seattle',
    dateAllocated: '12 Mar, 2023',
    status: StatusType.error,
    assignedTo: { serverAddress: '192.168.0.101', serverType: 'd1.c2.large' },
    manage: true,
  },
  {
    id: 5,
    ipaddress: '10.0.0.255',
    location: 'NYC',
    dateAllocated: '09 Apr, 2023',
    status: StatusType.active,
    assignedTo: { serverAddress: '10.0.0.255', serverType: 'd1.c1.large' },
    manage: true,
  },
  {
    id: 6,
    ipaddress: '172.16.254.1',
    location: 'Chicago',
    dateAllocated: '24 May, 2023',
    status: StatusType.provisioning,
    assignedTo: { serverAddress: '172.16.254.1', serverType: 'd1.c1.large' },
    manage: true,
  },
];

const IpAddressesTable: React.FC<{ searchTerm?: string }> = ({ searchTerm = '' }) => {
  const filteredRows = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return rowsMin;
    return rowsMin.filter(r => r.ipaddress.toLowerCase().includes(term));
  }, [searchTerm]);

  return (
    <TrafficTableContainer>
      <div style={{ height: '100%', width: '100%' }}>
        <DataGrid rows={filteredRows} columns={columnsMin} />
      </div>
    </TrafficTableContainer>
  );
};

export default IpAddressesTable;
