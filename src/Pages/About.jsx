import React from 'react'
import Header from '../Components/Header'

const About = () => {
    return (
        <>
            <Header />
            <div className='p-5'>
                <h1 className='text-primary fw-bold text-center'>About Raynott E Tech</h1>
                <p className=' mt-sm-5' style={{textAlign:'justify'}}>Raynott E-Tech is a forward-driven technology company focused on building smart, scalable, and efficient digital solutions for modern businesses. We specialize in turning real-world challenges into practical, high-performance products that deliver measurable results, not just promises. <br />

                    Our work spans custom software development, web and mobile applications, cloud-based solutions, and enterprise-grade digital systems. Every product we build is engineered for reliability, speed, and long-term scalability, backed by clear architecture and strong technical foundations. <br />

                    What sets us apart is our commitment to clarity and execution. We avoid unnecessary complexity, focus on what actually works, and bring ideas to life with precision and accountability. Whether you're a startup aiming to launch fast or an established company upgrading your digital ecosystem, we deliver solutions built to grow with your business—not break under pressure.
                    </p>
                    <p className='text-center'>At Raynott E-Tech, technology is not just a service. It’s our craft, and we build it to last</p>
            </div>
        </>
    )
}

export default About