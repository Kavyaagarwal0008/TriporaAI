import { Plane } from "lucide-react"
import {motion} from "motion/react"
import notFoundImage from "../assets/404.png";
import { useNavigate } from "react-router-dom";

function NotFound() {

    const navigate = useNavigate();

    const handleGoHome = () => {
        navigate("/home", { replace: true });
    };
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-b from-[#e8f0ff] via-white to-[#f3f7ff] p-4 text-slate-900">

        {/* Top left circle*/}
        <motion.div
        animate={{y:[0,50,0], x:[0,30,0]}}
        transition={{duration:8, repeat:Infinity}}
        className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-300/40 blur-3xl sm:h-96 sm:w-96"
        />

        {/* bottom right circle */}
        <motion.div
        animate={{y:[0,-50,0], x:[0,-30,0]}}
        transition={{duration:8, repeat:Infinity}}
        className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-blue-200/60 blur-3xl sm:h-96 sm:w-96"
        />

        <motion.div 
        initial={{x:"-20vw"}}
        animate={{x:"110vw",y:[0,-25,0,25,0]}}
        transition={{duration:6, repeat:Infinity, ease:"linear"}}
        className="absolute left-0 top-[15%] flex -translate-y-1/2 items-center">

            <div className="h-px w-32 bg-linear-to-r from-transparent to-blue-500"/>
            <Plane className="h-9 w-9 rotate-45 text-blue-600"/>

        </motion.div>

        {/* 404 Illustration */}
        <motion.button
            type="button"
            onClick={handleGoHome}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative z-20 w-full max-w-6xl cursor-pointer rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-blue-400"
            aria-label="404 Page Not Found. Click to go to Home"
        >
            <motion.img
                src={notFoundImage}
                alt="TriporaAI 404 - Page Not Found. Click to return home."
                className="h-150 w-400 rounded-2xl object-contain"
                animate={{ y: [0, -5, 0] }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </motion.button>

    </div>
  )
}

export default NotFound
