import React from 'react'
import './Mensaje.css'

function mensaje(){
    return(
        <div class="card">
          <img src="./src/assets/img/images.jpg" alt="" />
          <div class="card-content">
            <h3 class="card-top-title">PRESENTACIÓN</h3>
    
            <div class="card-bottom-info">
              <h2 class="card-main-title">Shakira</h2>
              <p class="card-description">Famosa cantante Colombiana.</p>
            </div>

            <div class="card-bottom-actions">
                <div class="action-item">
                    <img src="./src/assets/img/espectadores.png" alt="views" />
                    <span>1.2k</span>
                </div>
                <div class="action-item">
                  <img src="./src/assets/img/como.png" alt="likes" />
                  <span>450</span>
                </div>
                <button class="follow-btn">Follow +</button>
            </div>

          </div>
        </div>
    );
}

export default mensaje

