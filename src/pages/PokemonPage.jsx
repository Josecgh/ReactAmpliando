import { useState } from 'react'
import PokemonDetails from '../components/PokemonDetails';
import PokemonDetails2 from '../components/PokemonDetails2';
import PokemonList from '../components/PokemonList';
import DetailsWrapper from '../hoc/DetailsWrapper';

function PokemonPage() {
  const [selectedPkmn, setSelectedPkmn] = useState();
  const [selectedPkmn2, setSelectedPkmn2] = useState();

  const getDetails1 = (likes, increaseLikes) => {
    return (
      <PokemonDetails
        pokemon={selectedPkmn}
        likes={likes}
        increaseLikes={increaseLikes}
      ></PokemonDetails>
    );
  };

  const getDetails2 = (likes, increaseLikes) => {
    return (
      <PokemonDetails2
        pokemon={selectedPkmn2}
        likes={likes}
        increaseLikes={increaseLikes}
      ></PokemonDetails2>
    );
  };

  return (
    <main className='main'>
      <h2>Pokemons seleccionados</h2>
      {selectedPkmn && (
        <DetailsWrapper render={getDetails1}></DetailsWrapper>
      )}
      {selectedPkmn2 && (
        <DetailsWrapper render={getDetails2}></DetailsWrapper>
      )}
      <h2>Pokedex</h2>

      <PokemonList
        selectPkmn={setSelectedPkmn}
        selectPkmn2={setSelectedPkmn2}
      ></PokemonList>
    </main>
  )
}

export default PokemonPage