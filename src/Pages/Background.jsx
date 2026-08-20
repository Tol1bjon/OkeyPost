
import bgImage from '../assets/фон (21).png'

export default function Background({ children, py }) {
  return (
    <div style={{backgroundImage: `url('${bgImage}')`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', borderRadius: "30px"}} className="max-w-[1400px] m-[auto] w-full">
        <div style={{ paddingTop: py, paddingBottom: py }} className="max-w-[1200px] m-auto flex items-center justify-between">
            {children}
        </div>
    </div>
  )
}
