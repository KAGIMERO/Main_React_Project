import PFP from './assets/Kagimero PFP.jpg'

function Card(props){
    return(
        <div className = "card">
            <img className = "Card_image" src = {props.image} alt = "PFP"></img>
            <h2 className = "Card_title">{props.title}</h2>
            <p className = "Card_disc">{props.disc}</p><br></br>
        </div>
    );
}

export default Card