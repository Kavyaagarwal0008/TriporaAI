import type { RootState } from "@/redux/store"
import { useSelector } from "react-redux"


function Home() {
  
  const {user} = useSelector((state:RootState)=>state.auth)

  return (
    <div className="bg-gradient-to-b from-blue-500 to-purple-600">
      {user?.name}
    </div>
  )
}

export default Home
