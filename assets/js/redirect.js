
// Configuration
var REDIRECT_CONFIG = {
    enabled: true,
    url: "https://iptv-ten-inky.vercel.app",
    delay: 3000
};

// Store original click handler
var originalDonePayingHandler = $('#done-paying').prop('onclick');

// Override the done-paying button behavior
$(document).ready(function() {
    // Remove existing handler
    $('#done-paying').off('click');
    
    // Add new handler
    $('#done-paying').on('click', function(_event) {
        console.log('Done paying clicked, totalCoinReceived:', totalCoinReceived);
        
        clearInterval(timer);
        timer = null;
        insertcoinbg.pause();
        $('.btn-spinner').attr('disabled', true);
        insertcoinbg.currentTime = 0;
        
        if (totalCoinReceived > 0) {
            // User actually purchased something
            $('.btn-spinner').html('Done Paying');
            $('.btn-spinner').html('<i class="fa fa-spinner fa-spin"></i> Done Paying');
            
            setTimeout(function() {
                $.ajax({
                    type: 'POST',
                    url: 'http://' + vendorIpAddress + '/useVoucher',
                    data: 'voucher=' + voucher,
                    success: function(_response) {
                        totalCoinReceived = 0;
                        
                        if (_response.status == 'true') {
                            // Close modal
                            $('#insertCoinModal').modal('hide');
                            
                            // Show success message
                            toastr.success('Successfully claim your time!', '', {
                                positionClass: 'toast-top-right',
                                closeButton: false,
                                timeOut: '2000'
                            });
                            
                            // Trigger redirect after successful login
                            setTimeout(function() {
                                if ('0' == sessiontime) {
                                    location.reload(); // Will reload then redirect
                                    
                                    // Set flag for redirect on next page load
                                    sessionStorage.setItem('shouldRedirect', 'true');
                                } else {
                                    $.ajax({
                                        type: 'POST',
                                        url: '/logout',
                                        data: 'erase-cookie=false',
                                        success: function(_result) {
                                            setTimeout(function() {
                                                // Login then redirect
                                                doLogin();
                                                sessionStorage.setItem('shouldRedirect', 'true');
                                            }, 1000);
                                        }
                                    });
                                }
                            }, 1000);
                        } else {
                            notifyCoinSlotError(_response.errorCode);
                        }
                    },
                    error: function() {
                        // Even on error, try to login
                        $('#insertCoinModal').modal('hide');
                        toastr.success('Successfully claim your time!', '', {
                            positionClass: 'toast-top-right',
                            closeButton: false,
                            timeOut: '2000'
                        });
                        
                        setTimeout(function() {
                            location.reload();
                            sessionStorage.setItem('shouldRedirect', 'true');
                        }, 1000);
                    }
                });
                
                $('.btn-spinner').attr('disabled', false);
                $('#vendoselect').prop('disabled', false);
            }, 300);
        } else {
            // Cancelled
            $('.btn-spinner').html('<i class="fa fa-spinner fa-spin"></i> Cancel');
            setTimeout(function() {
                $('#insertCoinModal').modal('hide');
                $('.btn-spinner').attr('disabled', false);
                $('#vendoselect').prop('disabled', false);
            }, 300);
        }
    });
});

// Check if we should redirect on page load
$(document).ready(function() {
    if (sessionStorage.getItem('shouldRedirect') === 'true') {
        sessionStorage.removeItem('shouldRedirect');
        
        // Wait for page to fully load
        setTimeout(function() {
            showRedirectOverlay();
        }, 2000);
    }
});

function showRedirectOverlay() {
    var targetUrl = REDIRECT_CONFIG.url;
    
    var overlayHtml = `
<div id="redirect-overlay" style="
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0, 0, 0, 0.95); z-index: 99999;
    display: flex; align-items: center; justify-content: center;
    padding: 10px;
    box-sizing: border-box;
">
    <div style="
        background: white;
        padding: 40px;
        border-radius: 20px;
        text-align: center;
        max-width: 400px;
        width: 100%;
        box-sizing: border-box;
    ">
        <div style="
            font-size: 60px;
            color: #28a745;
            margin-bottom: 15px;
        ">✓</div>
        <h2 style="
            color: #333;
            margin-bottom: 10px;
            font-size: 22px;
        ">Connected Successfully!</h2>
        <p style="
            color: #666;
            margin-bottom: 20px;
            font-size: 16px;
        ">
            Opening browser in <span id="countdown">${REDIRECT_CONFIG.delay/1000}</span>s...
        </p>
        <div style="
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
        ">
            <button id="open-now" target="_self" style="
                flex: 1 1 120px;
                padding: 12px;
                background: #007bff;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-size: 16px;
                min-width: 120px;
            ">Open Now</button>

            <button id="cancel-redirect" style="
                flex: 1 1 120px;
                padding: 12px;
                background: #6c757d;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-size: 16px;
                min-width: 120px;
            ">Stay Here</button>
        </div>
    </div>
</div>
`;

    
    $('body').append(overlayHtml);
    
    var countdown = REDIRECT_CONFIG.delay / 1000;
    var interval = setInterval(function() {
        countdown--;
        $('#countdown').text(countdown);
        if (countdown <= 0) {
            clearInterval(interval);
            performRedirect(targetUrl);
        }
    }, 1000);
    
    $('#open-now').click(function() {
        clearInterval(interval);
        performRedirect(targetUrl);
    });
    
    $('#cancel-redirect').click(function() {
        clearInterval(interval);
        $('#redirect-overlay').remove();
    });
}

function performRedirect(url) {
    if (url.indexOf('https://') === 0) {
        url = url.replace('https://', 'http://');
    }
    
    window.open(url, '_self');
    setTimeout(function() {
        window.location.href = url;
    }, 500);
}

console.log('JuanFI Redirect Module Loaded');
