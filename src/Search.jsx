import { useEffect, useState } from "react";
function Search() {

    const [countries, setCountries] = useState([]);
    const [search, setSearch] = useState("");
    const [filteredCountries, setFilteredCountries] = useState([]);

    useEffect(() => {
        const fetchit = async () => {
            const response = await fetch("https://codejudge-question-artifacts-dev.s3.amazonaws.com/q-1709/data.json")
            const data = await response.json();
            setCountries(data);
        };
        fetchit();
    }, []);

    useEffect(() => {
        if (search.trim() === "") {
            setFilteredCountries([]);
            return;
        }
        const matches = countries.filter((country) =>
            country.name.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredCountries(matches);
    }, [search, countries]);

    function FormatPopulation(num) {
        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(2) + " Billion";
        }
        else if (num >= 1000000) {
            return (num / 1000000).toFixed(2) + " Million";
        }
        else if (num >= 1000) {
            return (num / 1000).toFixed(2) + " Thousand";
        }
        else {
            return num;
        }
    }

    return (
        <>
            <div style={{
                position: "fixed",
                top: 0,
                left: 0,
                padding: "18px 32px",
                fontWeight: "bold",
                fontSize: "22px",
                color: "#3b82f6",
                letterSpacing: "1px",
                background: "rgba(255,255,255,0.95)",
                zIndex: 1000,
                boxShadow: "0 2px 8px #e5e7eb"
            }}>
                Country-Search
            </div>
            <div className="search-box" style={{ width: "400px", margin: "100px auto 40px auto" }}>
                <input
                    type="search"
                    placeholder="Search Country..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "12px",
                        fontSize: "16px",
                        borderRadius: "8px",
                        border: "1px solid #3b82f6"
                    }}
                />
            </div>
            <div style={{ width: "400px", margin: "0 auto" }}>
                {search && filteredCountries.length === 0 && (
                    <div style={{
                        textAlign: "center",
                        color: "#888",
                        padding: "24px",
                        background: "#fff",
                        borderRadius: "8px",
                        boxShadow: "0 2px 8px #e5e7eb"
                    }}>
                        No country found!
                    </div>
                )}
                {filteredCountries.map(country => (
                    <div
                        key={country.code}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            background: "#fff",
                            borderRadius: "8px",
                            boxShadow: "0 2px 8px #e5e7eb",
                            padding: "16px",
                            marginBottom: "12px"
                        }}
                    >
                        <img
                            src={country.flag}
                            alt={country.name}
                            style={{
                                width: "48px",
                                height: "32px",
                                objectFit: "cover",
                                borderRadius: "4px",
                                marginRight: "16px"
                            }}
                        />
                        <div>
                            <div style={{ fontWeight: "bold", fontSize: "18px" }}>{country.name}</div>
                            <div style={{ color: "#555", fontSize: "14px" }}>Population: {FormatPopulation(country.population)}</div>
                            <div style={{ color: "#3b82f6", fontSize: "14px" }}>Region: {country.region}</div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
export default Search;