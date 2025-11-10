import React from 'react'
import { request } from '../config/request'

export const Profile = () => {
    React.useEffect(() => {
        request.get("/messages").then((res) => {

        })
    }, [])
  return (
    <div>Profile</div>
  )
}
