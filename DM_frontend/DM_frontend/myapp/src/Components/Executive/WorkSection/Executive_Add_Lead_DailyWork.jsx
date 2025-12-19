import React, { useEffect, useState } from 'react'
import Executive_sidebar from '../Executive_sidebar'
import Executive_topbar from '../Executive_topbar'
import Breadcrumb from '../../Team_Lead/Schedule/Common/BreadCrumb'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import config from '../../../utils/config'

export default function Executive_Add_Lead_DailyWork() {
  const navigate = useNavigate()
  const location = useLocation()
  const selectedTask = location.state?.task
  console.log('Selected Task',selectedTask)
  const [search, setSearch] = useState('')
  const [clientData, setClientData] = useState([])
  const userId = localStorage.getItem("user_id");
// lead_collection_clients


useEffect(() => {
  const fetchClientData = async () => {
    try {
      const response = await axios.get(`${config.baseurl}get_clients_lead_collection/?user_id=${userId}`);
      console.log('API response:', response.data);
      if (response.data && Array.isArray(response.data)) {
        setClientData(response.data);
      } else {
        console.error('Unexpected API response format:', response.data);
        setClientData([]);
      }
    } catch (err) {
      console.error('API fetch error:', err);
      setClientData([]);
    }
  };
  if (userId) {  // optionally check userId exists
    fetchClientData();
  }
}, [userId]);

useEffect(() => {
  console.log('fetch clients field', clientData);
}, [clientData]);

const filteredData = Array.isArray(clientData)
  ? clientData.filter(item =>
      item.client?.client_name?.toLowerCase().includes(search.toLowerCase())
    )
  : [];


return (
    <div className='flex'>
        <div className='md:52 md:fixed h-screen bg-gray-800'>
            <Executive_sidebar/>
        </div>
        <div className='md:ml-52 w-full min-h-screen bg-black flex flex-col'>
          <Executive_topbar/>
          <Breadcrumb
              items={[
                  {label: "Work Section", path: "/executive_worksection"},
                  {label: "Ongoing Works", path: "/executive_ongoing_work"},
                  {label: "Add Daily Works", path: "/executive_add_lead_dailywork"},
              ]}
          />

          <div className="p-4 text-white">
            <div className="rounded-lg p-4 bg-[#191c24]">
              <div className="flex justify-between items-center mb-4 ">
                <h2 className="text-xl font-semibold text-white flex gap-2">
                  Clients for Lead Collection
                </h2>
              </div>
              <div className="flex w-full mb-6">
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full px-4 py-2 text-white rounded-md bg-gray-800"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="ml-2 px-3 py-2 text-white bg-red-500 hover:bg-red-600 rounded-md cursor-pointer"
                  ></button>
                )}
              </div>
              <div className='overflow-x-auto'>
                <table className='w-full px-4 py-2 text-white'>
                  <thead>
                    <tr className='text-gray-400 border-b border-gray-700 justify-center items-center text-center'>
                      <th className='px-3 py-2 cursor-pointer whitespace-nowrap'>No</th>
                      <th className='px-3 py-2 cursor-pointer whitespace-nowrap'>Client Name</th>
                      <th className='px-3 py-2 cursor-pointer whitespace-nowrap'>Start Date</th>
                      <th className='px-3 py-2 cursor-pointer whitespace-nowrap'>End Date</th>
                      <th className='px-3 py-2 cursor-pointer whitespace-nowrap'>Progress</th>
                      <th className='px-3 py-2 cursor-pointer whitespace-nowrap'>Client Required Feilds</th>
                      <th className='px-3 py-2 cursor-pointer whitespace-nowrap'>Lead</th>
                      <th className='px-3 py-2 cursor-pointer whitespace-nowrap'>Daily Work</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.length > 0 ? (
                      filteredData.map((item, index) => (
                          <tr
                            key={item.client.id}
                            className='text-gray-400 border-b border-gray-700 text-center'
                          >
                            <td className='py-2 px-3 whitespace-nowrap'>{index + 1}</td>
                            <td className='py-2 px-3 whitespace-nowrap'>{item.client.client_name}</td>
                            <td className='py-2 px-3 whitespace-nowrap'>{selectedTask.start_date || '-'}</td>
                            <td className='py-2 px-3 whitespace-nowrap'>{selectedTask.due_date || '-'}</td>
                            <td className='py-2 px-3 whitespace-nowrap'>
                              <div className='relative w-full bg-gray-200 h-4 rounded overflow-hidden'>
                                <div 
                                  className={`absolute top-0 left-0 h-4 transition-all duration-300 ${
                                    selectedTask.progress > 80
                                      ? 'bg-green-500'
                                      : selectedTask.progress > 10
                                      ? 'bg-yellow-500'
                                      : 'bg-red-500'
                                  }`}
                                  style={{ width: `${selectedTask.progress}%` }}
                                />
                              <span className='absolute inset-0 flex items-center justify-center text-xs font-bold text-black'>
                                {`${selectedTask.progress ?? 0}%`}
                              </span>
                              </div>
                            </td>
                            <td className='py-2 px-3 whitespace-nowrap text-left'>
                              {item.fields && item.fields.length > 0 ? (
                                item.fields
                                  .filter(f => f.field_lead_category === item.client.lead_category_id)
                                  .map((f, idx) => (
                                    <div key={idx}>{f.field_name}</div>
                                  ))
                              ) : (
                                <div>No fields</div>
                              )}
                            </td>
                            <td className='py-2 px-3 whitespace-nowrap'>
                              <button 
                                onClick={() => navigate('/executive_lead_category', {state: {task: selectedTask, leadCategory: item}})}
                                className='text-sm items-center px-2 py-1 rounded border border-blue-500 text-blue-500 hover:bg-blue-600 hover:text-white cursor-pointer'
                              >Add Leads</button>
                            </td>
                            <td className='py-2 px-3 whitespace-nowrap'>
                              <button
                                onClick={() => navigate('/executive_lead_daily_work', {state: {task: selectedTask}})}
                                className='text-sm items-center px-2 py-1 rounded border border-blue-500 text-blue-500 hover:bg-blue-600 hover:text-white cursor-pointer'
                              >Add Daily Works</button>
                            </td>
                          </tr>
                        
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className='text-gray-400 py-4'>No Task Found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}
