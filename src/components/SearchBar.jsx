import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { weatherApi } from '../services/api';
import { useDebounce } from '../hooks/useDebounce';

export default function SearchBar({ onSearch, onLocation }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  
  const debouncedQuery = useDebounce(query, 300);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const fetchCities = async () => {
      if (debouncedQuery.length > 2) {
        setIsSearching(true);
        const cities = await weatherApi.searchCities(debouncedQuery);
        setResults(cities);
        setIsSearching(false);
        setShowDropdown(true);
      } else {
        setResults([]);
        setShowDropdown(false);
      }
    };

    fetchCities();
  }, [debouncedQuery]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (city) => {
    onSearch(city.name);
    setQuery('');
    setShowDropdown(false);
  };

  const handleLocationClick = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          onLocation(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("Unable to retrieve your location");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
      setShowDropdown(false);
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto" ref={dropdownRef}>
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city..."
          className="w-full bg-white/20 backdrop-blur-md border border-white/30 text-white placeholder-white/70 rounded-full py-3 px-12 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
        />
        <Search className="absolute left-4 w-5 h-5 text-white/70" />
        <button
          type="button"
          onClick={handleLocationClick}
          className="absolute right-3 p-2 rounded-full hover:bg-white/20 transition-colors"
          title="Use Current Location"
        >
          <MapPin className="w-5 h-5 text-white" />
        </button>
      </form>

      {/* Autocomplete Dropdown */}
      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50">
          {isSearching ? (
            <div className="flex items-center justify-center p-4 text-white/70">
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Searching...
            </div>
          ) : results.length > 0 ? (
            <ul>
              {results.map((city, index) => (
                <li key={`${city.lat}-${city.lon}-${index}`}>
                  <button
                    onClick={() => handleSelect(city)}
                    className="w-full text-left px-4 py-3 text-white hover:bg-white/10 transition-colors flex items-center"
                  >
                    <MapPin className="w-4 h-4 mr-3 text-white/50" />
                    <span>{city.name}</span>
                    {city.state && <span className="text-white/50 ml-1">, {city.state}</span>}
                    <span className="text-white/50 ml-1">, {city.country}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-4 text-white/70 text-center">No cities found</div>
          )}
        </div>
      )}
    </div>
  );
}
