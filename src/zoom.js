
import { ReactDOM } from 'react';
import React from 'react';

function zoom(){

return(
    <div>
        <a class="btn zoom"><i class="fas fa-search-plus"></i></a>
        <a class="btn zoom-out"><i class="fas fa-search-minus"></i></a>
        <a class="btn zoom-init"><i class="fas fa-recycle"></i></a>

        <div class="box target">
        <h3>Target Box</h3>
        <p>Height 300px</p>
        <p>Width 300px</p>
        </div>
        <div class="box not-target">
        <h3>Not Target Box</h3>
        <p>Height 300px</p>
        <p>Width 300px</p>
</div>
    </div>
)
}
export default zoom;