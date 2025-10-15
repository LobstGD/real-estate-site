import './Feed.css'

export default function Feed() {
    return (
        <>
            <div className='main'>

                <div className='left-side'>
                    <h1 className='main-title'>
                        Elevate Your Property <br/>
                        Vision  Trusted Real <br />
                        Estate 
                    </h1>
                    <h4 className='phone-text'>
                        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, 
                        sed diam nonumy eirmod tempor  
                    </h4>
                    <div className='statistic'>
                        <div className='vertical-line'/>
                        <div>
                            <h2 className='m-info'>98,6%</h2>
                            <h3 className='u-info'>Trust Our Services</h3>
                        </div>
                        <div className='vertical-line'/>
                        <div>
                            <h2 className='m-info'>10.109K</h2>
                            <h3 className='u-info'>Using our services</h3>
                        </div>
                    </div>
                    <div className='line'/>
                    <div className='under-line'>
                        
                    </div>
                </div>

                <div className='right-side'>
                    <div className='main-image-placeholder'>
                        <div className='proven'>
                            <h3 className='proven-text'>Proven Track Record</h3>
                        </div>
                        <div className='image-container'>
                            <div className='u-main-image-placeholder'/>
                            <div className='u-main-image-placeholder'/>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}