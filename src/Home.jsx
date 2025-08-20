import './Home.css'
import myImg from './myimg.png'

function Home() {
    return <>
        <div className="profile_picture">
            <div className="summary">
                <h1>Sameer khan</h1>
                <p className= "para">I’m a dedicated web developer specializing in creating responsive, high-performance websites. My goal is to blend creativity with functionality to deliver exceptional results.</p>
            </div>

            <div className="picture">
                <img src={myImg} alt="profile_picture" />
            </div>
        </div>
    </>
}

export default Home;