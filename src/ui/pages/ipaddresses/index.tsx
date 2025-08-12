import { MainPageContainer } from '../../../styles/global';
import {
  IPAllocateButton,
  PageHeader,
  IPAddressesHeader,
  IPAddressesMainContent,
} from './styled';
import React, { useState } from 'react';
import SearchComponent from '../../../ui/components/common/input/search';
import IPAddressesTable from '../../components/lists/ipaddress-table';
import ShoppingBagIcon from '../../components/common/svgicons/ShoppingBagIcon';
import { Color } from '../../../constants/color';

export default function ServersPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <MainPageContainer>
      <PageHeader>
        <div className='page-title'>
          <label>Networking</label>
          <h1>IP Addresses</h1>
        </div>
        <div className='page-desc'>
          <p>Manage your allocated IP addresses</p>
        </div>
      </PageHeader>
      <IPAddressesMainContent>
        <IPAddressesHeader>
          <SearchComponent value={searchTerm} onChange={setSearchTerm} placeholder='Search IP...' />
          <IPAllocateButton className='button-secondary'>
            <ShoppingBagIcon stroke={Color.$white} />
            <label>Allocate additional IPs</label>
          </IPAllocateButton>
        </IPAddressesHeader>
        <IPAddressesTable searchTerm={searchTerm} />
      </IPAddressesMainContent>
    </MainPageContainer>
  );
}
