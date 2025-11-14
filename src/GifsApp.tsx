
import { GifList } from "./gifs/components/GifList";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { CustomHeader } from './shared/components/CustomHeader';
import { SearchBar } from "./shared/components/SearchBar";
import { useGifs } from "./gifs/hooks/useGifs";

export const GifsApp = () => {
 
  const { handleSearch,handleTermClicked,gifs,previousTerms} = useGifs();

  return (
    <>
      {/* header */}
      <CustomHeader title="Buscador de Gifs" description="Descubre y Comparte el Gif Perfecto" />

      {/* search */}
      <SearchBar
        placeholder="Buscar gif"
        onQuery={handleSearch}
      />

      {/* busquedas previas */}

      <PreviousSearches searches={previousTerms} onLabelClicked={handleTermClicked} />

      {/* Gifs */}
      <GifList gifs={gifs} />

    </>
  )
}
