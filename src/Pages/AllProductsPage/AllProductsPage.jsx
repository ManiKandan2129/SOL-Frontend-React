import React, { useState } from 'react'
import './AllProductsPage.css'
import LargeCards from '../../Components/LargeCards/LargeCards';
import tshirt1 from '../../assets/tshirt1.webp';
import tshirt2 from '../../assets/tshirt2.webp';
import tshirt3 from '../../assets/tshirt3.webp';
import tshirt4 from '../../assets/tshirt4.webp';
import tshirt5 from '../../assets/tshirt5.webp';
import Select from 'react-select'; 

function AllProductsPage() {

    const products = [
        { id: 1, title: 'Product 1', description: 'INR 1,199', cardimage: tshirt1 },
        { id: 2, title: 'Product 2', description: 'INR 1,199', cardimage: tshirt2 },
        { id: 3, title: 'Product 3', description: 'INR 1,199', cardimage: tshirt3 },
        { id: 4, title: 'Product 4', description: 'INR 1,199', cardimage: tshirt4 },
        { id: 5, title: 'Product 5', description: 'INR 1,199', cardimage: tshirt5 },
        { id: 6, title: 'Product 7', description: 'INR 1,199', cardimage: tshirt1 },
        { id: 6, title: 'Product 8', description: 'INR 1,199', cardimage: tshirt2 },
        { id: 6, title: 'Product 9', description: 'INR 1,199', cardimage: tshirt3 },
        { id: 6, title: 'Product 10', description: 'INR 1,199', cardimage: tshirt4 },
        { id: 6, title: 'Product 11', description: 'INR 1,199', cardimage: tshirt5 },
        { id: 6, title: 'Product 12', description: 'INR 1,199', cardimage: tshirt1 },
        { id: 6, title: 'Product 13', description: 'INR 1,199', cardimage: tshirt2 },
        { id: 6, title: 'Product 14', description: 'INR 1,199', cardimage: tshirt3 },
        { id: 6, title: 'Product 15', description: 'INR 1,199', cardimage: tshirt4 },
        { id: 6, title: 'Product 16', description: 'INR 1,199', cardimage: tshirt5 },
        { id: 6, title: 'Product 17', description: 'INR 1,199', cardimage: tshirt1 },
        { id: 6, title: 'Product 18', description: 'INR 1,199', cardimage: tshirt2 },
        { id: 6, title: 'Product 19', description: 'INR 1,199', cardimage: tshirt3 },
        { id: 6, title: 'Product 20', description: 'INR 1,199', cardimage: tshirt4 },
      ];

      const filterOptions = {
        collection: ['Summer', 'Winter', 'Autumn', 'Spring'],
        size: ['Small', 'Medium', 'Large', 'X-Large'],
        fit: ['Slim Fit', 'Regular Fit', 'Loose Fit'],
        pattern: ['Solid', 'Striped', 'Checked', 'Printed'],
        colors: ['Red', 'Blue', 'Green', 'Yellow', 'Black', 'White'],
        price: ['Under INR 500', 'INR 500 - 1000', 'INR 1000 - 1500', 'Above INR 1500'],
        occasion: ['Casual', 'Formal', 'Party', 'Sports'],
      };

      const [dropdownOpen, setDropdownOpen] = useState({
        collection: false,
        size: false,
        fit: false,
        pattern: false,
        colors: false,
        price: false,
        occasion: false
      });

      const dropdownOptions = [
        { value: 'curated', label: 'Curated For You' },
        { value: 'new', label: 'Newly Added' },
        { value: 'best', label: 'Best Selling' },
        { value: 'high-to-low', label: 'Price (High to Low)' },
        { value: 'low-to-high', label: 'Price (Low to High)' }
      ];

      const customStyles = {
        control: (provided) => ({
          ...provided,

        }),
        option: (provided, state) => ({
          ...provided,
          borderBottom: '1px dotted pink',
          color: state.isSelected ? 'white' : 'black',
          backgroundColor: state.isSelected ? 'hotpink' : 'white',
        }),
      };

      const [selectedOptions, setSelectedOptions] = useState(dropdownOptions[0]);

      const handleSelectChange = (selectedOption) => {
        setSelectedOptions(selectedOption);
      };

      

      const toggleDropdown = (dropdown) => {
        setDropdownOpen((prevState) => ({
          ...prevState, 
          [dropdown]: !prevState[dropdown], 
        }));
      };

      
    
      return (
        <div className="container-fluid content">
          <div className="row">
            {/* Sidebar for filters */}
            <div className="col-md-3 d-none d-md-block bg-light p-3 sidebar" style={{ maxHeight: '100vh', overflowY: 'auto' }}>
              <h4>Refine By</h4>
              
              {Object.keys(filterOptions).map((category) => (
                    <div key={category}>
                    <div className="mobile-dropdown" onClick={() => toggleDropdown(category)}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                        <span className={`dropdown-icon ${dropdownOpen[category] ? 'open' : ''}`}>▼</span>
                    </div>
                    <div className={`mobile-dropdown-content ${dropdownOpen[category] ? 'open' : ''}`}>
                        {filterOptions[category].map((option, index) => (
                        <div key={index}>
                            <input type="checkbox" id={`${category}-${option}`} /> <label htmlFor={`${category}-${option}`}>{option}</label>
                        </div>
                        ))}
                    </div>
                    </div>
                ))}
              
            </div>
    
            {/* Product display area */}
            <div className="col-md-9">

            <div className='prd-header'>
                <p>233 Products</p>

                <Select
                    options={dropdownOptions}
                    value={selectedOptions}
                    onChange={handleSelectChange}
                    className="custom-react-select"
                    classNamePrefix="react-select"
                    theme={(theme) => ({
                        ...theme,
                        borderRadius: 0,
                        colors: {
                            ...theme.colors,
                            primary25: '#ddd',
                            primary: '#1D1D1D',
                        },
                        })}
                />

            </div>

              <div className="row">
                {products.map((product) => (
                  <div key={product.id} className="col-6 col-sm-6 col-md-4 col-lg-3 card-column">
                    <LargeCards
                      title={product.title}
                      description={product.description}
                      cardimage={product.cardimage}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
}

export default AllProductsPage