
import React from 'react';
import $ from "jquery";
import './zoom.css'
import { Link } from 'react-router-dom';

function zoom(){
    var zoom = 1;
		
    $('.zoom').on('click', function(){
        zoom += 0.1;
        $('.target').css('transform', 'scale(' + zoom + ')');
    });
    $('.zoom-init').on('click', function(){
        zoom = 1;
        $('.target').css('transform', 'scale(' + zoom + ')');
    });
    $('.zoom-out').on('click', function(){
        zoom -= 0.1;
        $('.target').css('transform', 'scale(' + zoom + ')');
    });

return(
    <div>
                <Link className="csa zoom" onClick={zoom}><i className="fas fa-search-plus"></i></Link>
                <Link className="csa zoom-out" onClick={zoom}><i className="fas fa-search-minus"></i></Link>
                <Link className="csa zoom-init" onClick={zoom}><i className="fas fa-recycle"></i></Link>

                    <div className="box target">
                    <h3>Target Box</h3>
                    <p>Height 300px</p>
                    <p>Width 300px</p>
                    </div>
                    <div className="box not-target">
                    <h3>Not Target Box</h3>
                    <p>Height 300px</p>
                    <p>Width 300px</p>
                    </div>
    </div>
)
}
export default zoom;