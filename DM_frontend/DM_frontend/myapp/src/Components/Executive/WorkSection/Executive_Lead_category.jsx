import React, { useEffect, useState } from 'react'
import Executive_sidebar from '../Executive_sidebar'
import Executive_topbar from '../Executive_topbar'
import Breadcrumb from '../../Team_Lead/Schedule/Common/BreadCrumb'
import axios from 'axios'
import config from '../../../utils/config'
import { toast } from 'react-toastify'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

export default function Executive_Lead_category() {
  const userId = localStorage.getItem('user_id')
  console.log('userId',userId)
  const location = useLocation()
  const selectedTask = location.state?.task
  console.log('selected task',selectedTask)
  const [clientId, setClientId] = useState('')   // 👈 get clientId from URL
  const [leadCategories, setLeadCategories] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchLeadCategory = async () => {
      try {
        console.log('userId before fetchLeadCategory', userId)
        const response = await axios.get(`${config.baseurl}get_clients_lead_collection/?user_id=${userId}`)

        console.log('lead Category res', response.data)
        if(response.status === 200){
          setLeadCategories(response.data)
        }else{
          toast.error('Failed to fetch lead collection')
        }
      }catch(error){
        toast.error('Failed to fetch lead categories')
        console.log('Error fetching lead category', error)
      }
    }
    if (userId){
        fetchLeadCategory()
    }
  },[userId])

  useEffect(() => {
    console.log('fetch Lead categeory', leadCategories)
  },[leadCategories])

  return (
    <div className='flex'>
      <div className='md:w-52 md:fixed h-screen bg-gray-800'>
        <Executive_sidebar/>
      </div>
      <div className='md:ml-52 w-full min-h-screen bg-black flex flex-col'>
        <Executive_topbar/>
        <Breadcrumb
          items={[
            {label: 'Add Daily Works', path: '/executive_lead_daily_work'},
            {label: 'Lead Category', path: '/executive_lead_category'},
          ]}
        />

        <div className='p-4'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {selectedTask && leadCategories.map((items, index) => (
              <div
                key={index}
                onClick={() => {
                  console.log('Navigating with:', selectedTask, items)
                  navigate('/executive_add_lead', { 
                    state: { task: selectedTask, leadCategory: items } 
                  })
                }}
                className='bg-[#191c24] rounded-2xl shadow hover:shadow-lg transition duration-300 cursor-pointer p-5 text-white'
              >
                <div className='grid grid-cols-2 gap-4 text-sm'>
                  <div>
                    <span className='block text-gray-400'>Collection For</span>
                    <span>{items.client.lead_collection_for}</span>
                  </div>
                  <div>
                    <span className='block text-gray-400'>Target</span>
                    <span>{items.client.lc_target}</span>
                  </div>
                  <div>
                    <span className='block text-gray-400'>Start Date</span>
                    <span>{selectedTask.start_date}</span>
                  </div>
                  <div>
                    <span className='block text-gray-400'>End Date</span>
                    <span>{selectedTask.due_date}</span>
                  </div>
                  <div>
                    <span className='block text-gray-400'>Description</span>
                    <span className='truncate block'>{selectedTask.description}</span>
                  </div>
                  <div>
                    <span className='block text-gray-400'>Progress</span>
                    <span>{items.client.lc_progress}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
