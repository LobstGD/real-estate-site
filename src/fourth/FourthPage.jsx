import './FourthPage.css'

export default function FourthPage() {
    return (
        <div className='team-page'>
            <div className='left-side'>
                <div className='main-title'>
                    Meet our <br/>
                    professional <br/>
                    team
                </div>
                <div className='u-title'>
                    Lorem ipsum dolor sit amet, consetetur sadipscing elitr, 
                    sed diam nonumy eirmod tempor invidunt ut labore et dolore 
                    magna aliquyam erat, sed diam voluptua.
                </div>
                <div className='meet-button'>
                    <h6>Meet Now</h6>
                </div>
            </div>

            <div className='right-side'>
                <div className='background-figure'/>
                <div className='team-container'>
                    <div className='team-card'>
                        <div className='team-image-placeholder'/>
                        <h2 className='name'>Novella Cantika</h2>
                        <h6 className='job'>Marketing</h6>
                        <div className='circles'>
                            <div className='source'/>
                            <div className='source'/>
                            <div className='source'/>
                        </div>
                    </div>
                    <div className='team-card'>
                        <div className='team-image-placeholder'/>
                        <h2 className='name'>Adipadi Sadewa</h2>
                        <h6 className='job'>Architect</h6>
                        <div className='circles'>
                            <div className='source'/>
                            <div className='source'/>
                            <div className='source'/>
                        </div>
                    </div>
                    <div className='team-card'>
                        <div className='team-image-placeholder'/>
                        <h2 className='name'>Rodrigo Conzales</h2>
                        <h6 className='job'>Supervisor</h6>
                        <div className='circles'>
                            <div className='source'/>
                            <div className='source'/>
                            <div className='source'/>
                        </div>
                    </div>
                </div> 
            </div>
        </div>
    )
}