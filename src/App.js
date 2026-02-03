import Header from './Header.js'
import Nom from './Nom.js'
import Footer from './Footer.js'
import Service_list from './Service_list.js';
import Card from './Card.js';
import Button from './Button.js'
import KPFP from './assets/Kagimero PFP.jpg'
import HPFP from './assets/funny-striped-kitten-sitting-and-smiling.webp'
import MPFP from './assets/arnold.webp'
import HAPFP from './assets/chefs-hat-studio-shot-close-up.webp'

function App() {
  return(<>
      <Header/>
      <Service_list/>
      <h3>Our Team</h3>
      <Card image = {KPFP} title = "Kagimero" disc = "I code for fun as well as suffering."/>
      <Card image = {HPFP} title = "Zaza" disc = "I love cats and makeup for a living."/>
      <Card image = {HAPFP} title = "Hanouna" disc = "I am the best cook ever (ironicaly)."/>
      <Card image = {MPFP} title = "MommaMide" disc = "Pray, Gym, Code, Football, Eat, Repeat."/><br></br>
      <Button/>
      <Footer/>
    </>
  );
}


export default App;
