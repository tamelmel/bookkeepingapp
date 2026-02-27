import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Pagination from '@mui/material/Pagination';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

const ClientList = () => {
  const [items, setItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageParam, setPageParam] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(2);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    console.log('inside useEffect'); 
    initFetchItems();
  }, []);

  const initFetchItems = async () => {
    try {
      console.log('calling initFetchItems -- pageParam:', pageParam); 
      console.log('calling initFetchItems -- itemsPerPage:', itemsPerPage); 
      
      await callAPI(pageParam, itemsPerPage);


    } catch (error) {
      console.error('Error initFetchItems items:', error);
    }
  };

  const callAPI = async (pageParam, itemsPerPage) => {

      const apiUrl = `/api/client/get-all?page=${pageParam}&size=${itemsPerPage}&sortBy=id`
      const response = await axios.get(apiUrl);
      console.log('API Response:', response.data); 
      const data = await response.data.data;
      console.log('API Data content:', data.content); 
      setItems(data.content); 
      setTotalPages(data.totalPages);

  };

  const handleChangePage = (newPage) => {
    console.log('handleChangePage -- Changing page to: ', newPage);
    setCurrentPage(newPage);
    setPageParam(newPage-1);
  };

  const reFetchItems = async (currentPage, itemsPerPage) => {
    console.log('reFetchItems');
     try {

      var currPageParam = currentPage;

      if(currentPage > 0){
          currPageParam = currPageParam - 1;
      }

      await callAPI(currPageParam, itemsPerPage);

    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };


  const handleChangeRowsPerPage = (event) => {
    console.log('handleChangeRowsPerPage -- Changing items per page to: ', event.target.value);
    setItemsPerPage(event.target.value);
    setCurrentPage(0);

    reFetchItems(0, event.target.value);

  };



  return (
    <div>
      <div align='right'>
          <br/>
          <Button variant="contained"  size="small" color="success" 
            tag={Link} to="/clients/new">
            Add Client
          </Button>
      </div>
      <h3>Client List</h3>

      <Table className="mt-4">
        <thead>
           <tr>
             <th width="1%" align='left'>#</th>
             <th width="30%" align='left'>Company Name</th>
             <th width="30%" align='left'>Name </th>
             <th width="30%" align='left'>Email</th>
             <th width="40%" align='left'>Actions</th>
          </tr>
        </thead>
        <tbody>
            {items.map((item, index) => (
              <tr key={item.code}>
                <td width="10%">{index+1}</td>
                <td width="30%">{item.companyName}</td>
                <td width="30%">{item.lastName}, {item.firstName}</td>
                <td width="30%">{item.email}</td>
                <td width="40%">Actions</td>
              </tr>
            ))}
            
        </tbody>
      </Table>

       <br/>
        Item per page: &nbsp; 
       <select name="page-size" id="page-size" onChange={handleChangeRowsPerPage}>
        <option value={2}>2</option>
        <option value={3}>3</option>
        <option value={5}>5</option>
        <option value={10}>10</option>
      </select>
      <Pagination
        color="primary"
        count={totalPages}
        onChange={(event, value) => {handleChangePage(value); reFetchItems(value, itemsPerPage);}}
        page={currentPage}
        size="medium"
      ></Pagination>
    </div>
  );

  

};

export default ClientList;