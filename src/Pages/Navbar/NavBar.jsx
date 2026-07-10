import React, { useContext } from 'react';
import './AppNav.css';
import solLogo from '../../assets/sol_white.png'; 
import cartIcon  from '../../assets/Cart-bag.png';
import profileIcon from '../../assets/pofile.png';
import favouriteIcon from '../../assets/favourite.png';
import searchIcon from '../../assets/search2.png';
import burgerIcon from '../../assets/burger.png';
import { Context } from '../../ContextApi/Context';
import { useNavigate } from 'react-router-dom';
import Badge from '@mui/material/Badge';
import { useMediaQuery } from '@mui/material';

function NavBar() {
  const Navigate = useNavigate();
  const { toggleSideMenu, navBarTop, toggleDrawer } = useContext(Context);
  const isSmallScreen = useMediaQuery('(max-width:576px)');

  const handleSearchPage = () => {
    Navigate('/Search');
  };
  const handleWishlistPage = () => {
    Navigate('/Wishlist');
  };
  const handleHomePage = () => {
    Navigate('/');
  };

  return (
    <div>
      <div className='col-12' id='nav-col-12' style={{ top: `${navBarTop}px` }}>
        <img src={solLogo} alt="Logo" className="nav-logo" onClick={handleHomePage} />

        <div className='leftIcons' onClick={toggleSideMenu}>
          <img src={burgerIcon} alt="Menu" className="Nav-icon-burger" />
        </div>

        <div className='rightIcons'>
          <img src={profileIcon} alt="Profile" className="Nav-icon-profile" />
          <img src={searchIcon} alt="Search" className="searchIcon" onClick={handleSearchPage} />
          <img src={favouriteIcon} alt="Favourites" className="Nav-icon-heart" onClick={handleWishlistPage} />
          {!isSmallScreen && ( 
            <Badge badgeContent={3} sx={{'& .MuiBadge-badge': {backgroundColor: 'white', color: 'black'}}}>
              <img src={cartIcon} alt="Cart" className="Nav-icon" onClick={() => toggleDrawer(true)} />
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}

export default NavBar;
