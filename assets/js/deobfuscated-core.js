var errorCodeMap = []
errorCodeMap['coin.not.inserted'] = 'Coin not inserted'
errorCodeMap['coinslot.busy'] = 'Bawal sabay mag insertcoin. BE PATIENT!'
;(errorCodeMap['coin.not.inserted'] = 'Coin not inserted'),
  (errorCodeMap['coinslot.busy'] = 'Bawal sabay mag insertcoin. BE PATIENT!')
errorCodeMap['coin.slot.banned'] =
  'You have been banned from using coin slot  due to multiple request for insert coin,  please try again later!'
errorCodeMap['no.internet.detected'] =
  'No internet connection as of the moment,  Please try again later'
errorCodeMap['product.hash.invalid'] =
  'Product hash has been tampered,  your a hacker'
errorCodeMap['convertVoucher.empty'] = 'Please enter voucher code to convert'
errorCodeMap['load.not.enough'] =
  'Machine has insufficient load to cater your request'
errorCodeMap['eload.failed'] = 'Sorry, Eload processing is failed'
var totalCoinReceived = 0
insertcoinbg = new Audio('assets/insertcoinbg.mp3')
insertcoinbg.loop = true
var coinCount = new Audio('assets/coin-received.mp3'),
  loaddel = 6500,
  voucher = '',
  insertingCoin = false,
  TOPUP_INTERNET = 'INTERNET',
  TOPUP_ELOAD = 'ELOAD',
  topupMode = TOPUP_INTERNET,
  voucherToConvert = '',
  dev_ip = $('#device-ip').html(),
  flagTimer = 'pause',
  isPaused = false,
  uIp = $('.uIp').html(),
  mac = $('#device-mac').html(),
  macNoColon = replaceAll(mac, ':'),
  sessiontime = $('#sessiontime').val(),
  interfaceName = $('#interfaceName').val(),
  nouptime = $('#nouptime').val(),
  vendorIpAddress = ''
function timeReached() {
  toastr.info('Time Limit Reached!', 'Disconnecting!', {
    positionClass: 'toast-top-right',
    closeButton: false,
    progressBar: true,
    timeOut: '1000',
  })
  $.ajax({
    type: 'POST',
    url: '/logout',
    data: 'erase-cookie=true',
    success: function (_0x4e7f59) {
      setTimeout(function () {
        location.reload()
      }, 500)
    },
  })
}
function pause() {
  var _0x56e9f0, _0x16e739
  if ('pause' == flagTimer) {
    if (pausetimeLimiter) {
      var _0xbf1e58 = pausetimeLimit - getStorageValue('pausetimeLimit')
      _0xbf1e58 <= 0 &&
        ($('#pauseTimeBtn').addClass('hide'),
        $('#pauseTimeBtnExp').removeClass('hide'),
        $('#pauseTimeBtnExp').html('Pause Time (<b>0</b>)'))
    }
    $.ajax({
      type: 'POST',
      url: '/logout',
      data: 'erase-cookie=true',
      success: function (_0x4caee1) {
        if (pausetimeLimiter) {
          if (getStorageValue('pausetimeLimit') == null) {
            setStorageValue('pausetimeLimit', 1)
          } else {
            var _0x2aad68 = getStorageValue('pausetimeLimit'),
              _0x10b0f6 = +_0x2aad68 + 1
            setStorageValue('pausetimeLimit', _0x10b0f6)
          }
        }
        $('#pauseTimeBtn').html(
          '<i class="fa fa-spinner fa-spin"></i> Pause Time'
        )
        setTimeout(function () {
          $('#rtime').addClass('paused')
          $('#rtime').removeClass('text-primary')
          $('#hideshow4').show()
          $('#timesign').html(
            '<small style="color:#748c8a;text-transform: uppercase;">Click resume time button to continue surfing</small>'
          )
          $('#rtime').addClass('paused'),
            $('#rtime').removeClass('text-primary')
          $('#pauseTimeBtn').html('Resume Time')
        }, 300)
        pausetimeLimiter &&
          _0xbf1e58 <= 0 &&
            ($('#pauseTimeBtn').addClass('hide'),
            $('#pauseTimeBtnExp').removeClass('hide'),
            $('#pauseTimeBtnExp').html('Pause Time (<b>0</b>)'))
      },
    })
    isPaused = true
    flagTimer = 'resume'
  } else {
    isPaused = false
    flagTimer = 'pause'
    _0x56e9f0 = $('#nouptime').val()
    _0x16e739 = 1 == loginOption ? _0x56e9f0 : ''
    $.ajax({
      type: 'POST',
      url: '/login',
      data: {
        username: _0x56e9f0,
        password: _0x16e739,
      },
    })
    $('#pauseTimeBtn').html('<i class="fa fa-spinner fa-spin"></i> Resume Time')
    setTimeout(function () {
      $('#timesign').html('Remaining Time:')
      $('#rtime').addClass('text-primary')
      $('#hideshow4').show()
      $('#timesign').html('Remaining Time:'),
        $('#rtime').addClass('text-primary')
      if (pausetimeLimiter) {
        var _0x46830f = pausetimeLimit - getStorageValue('pausetimeLimit')
        _0x46830f <= 0 &&
          ($('#pauseTimeBtn').addClass('hide'),
          $('#pauseTimeBtnExp').removeClass('hide'),
          $('#pauseTimeBtnExp').html('Pause Time (<b>0</b>)'))
        $('#pauseTimeBtn').html('Pause Time (<b>' + _0x46830f + '</b>)')
      } else {
        $('#pauseTimeBtn').html('Pause Time')
      }
    }, 300)
  }
}
function pauseBtnLimited() {
  toastr.error(
    'You have TAP PAUSE TIME ' +
      pausetimeLimit +
      ' consecutives without inserting a coin, Please wait for ' +
      pausetimeReset +
      'minutes to use it again!',
    'Sorry!',
    {
      positionClass: 'toast-top-right',
      closeButton: false,
      timeOut: '3000',
    }
  )
  var _0x2c7305 = pausetimeLimit - getStorageValue('pausetimeLimit')
  $('#pauseTimeBtnExp').attr('disabled', true)
  $('#pauseTimeBtn').addClass('hide')
  $('#pauseTimeBtnExp').removeClass('hide')
  $('#pauseTimeBtnExp').html('Pause Time (<b>' + _0x2c7305 + '</b>)')
  setTimeout(function () {
    setStorageValue('pausetimeLimit', 0)
    $('#pauseTimeBtnExp').attr('disabled', false)
    pauseBtnTimerReset()
  }, pausetimeReset * 60000)
}
function pauseBtnTimerReset() {
  var _0x32d9e0 = pausetimeLimit - getStorageValue('pausetimeLimit')
  _0x32d9e0 > 0 &&
    ($('#pauseTimeBtn').removeClass('hide'),
    $('#pauseTimeBtnExp').addClass('hide'),
    location.reload())
}
function getRemainTime(_0x3b12d7) {
  var _0x49fb2c = replaceAll(mac, ':'),
    _0x5efbc0 = getStorageValue('activeVoucher'),
    _0x1e3d2b = $('#user').val()
  vc = null == _0x5efbc0 ? ('' == _0x1e3d2b ? _0x49fb2c : _0x1e3d2b) : _0x5efbc0
  _0x5efbc0 = 1 == loginOption ? vc : ''
  $.ajax({
    type: 'GET',
    url: '/login',
    data: {
      username: vc,
      password: _0x5efbc0,
    },
    success: function (_0x478ef6) {
      return (
        $.ajax({
          type: 'GET',
          url: '/status',
          success: function (_0x46d6dd) {
            var _0x46d6dd = parseInt(_0x46d6dd)
            $('#loaderDiv').html("<div class='spinner hidden'></div>")
            0 < _0x46d6dd
              ? ($.ajax({
                  type: 'POST',
                  url: '/logout',
                  data: 'erase-cookie=true',
                }),
                getStorageValue('activeMac') != $('#device-mac').html() &&
                  doResumefix(),
                $('#vouLoginBtn').click(function (_0x233622) {
                  voucherAction()
                }),
                $('#username').prop('disabled', false),
                $('#username').attr('placeholder', 'Enter Voucher here...'),
                $('#timesign').html(
                  '<small style="color:#748c8a;text-transform: uppercase;">Click resume time button to continue surfing</small>'
                ),
                $('#status').html(
                  '<span class="text-dark"><i class="fa fa-pause text-dark blink"></i> Time Pause</span>'
                ),
                $('#hideshow4').show(),
                $('#pauseTimeBtn').html('Resume Time'),
                $('#pauseTimeBtn').click(function (_0x47ff58) {
                  $('#pauseTimeBtn').html(
                    '<i class="fa fa-spinner fa-spin"></i> Pause Time'
                  )
                  setTimeout(function () {
                    doResumefix()
                  }, 300)
                }),
                $('#remainTime').html(secondsToDhms(_0x46d6dd)))
              : (1 == _0x3b12d7
                  ? ($('#vouLoginBtn').click(function (_0x20896b) {
                      doConnect()
                    }),
                    $('#username').prop('disabled', false),
                    $('#username').attr('placeholder', 'Enter Voucher here...'),
                    fetchVoucher(),
                    removeStorageValue('activeVoucher'))
                  : getRemainTime(_0x3b12d7 + 1),
                $('#status').html(
                  '<span class="text-danger"><i class="fa fa-disco text-danger"></i> Disconnected</span>'
                ),
                $('#ExP').hide(),
                $('#remainTime').html(
                  "<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'>--</span>"
                ),
                $('#pauseTimeBtn').hide(),
                $('#userewardVoucher').hide(),
                $('#hideshow').hide(),
                $('#hideshow4').hide(),
                removeStorageValue('activeVoucher'))
          },
        }),
        false
      )
    },
  })
}
function doResumefix() {
  var _0x58989a = getStorageValue('activeVoucher'),
    _0x409f65 = $('#user').val()
  return (
    (voucher =
      null == _0x58989a
        ? '' == _0x409f65
          ? replaceAll(mac, ':')
          : _0x409f65
        : getStorageValue('activeVoucher')),
    (_0x409f65 = 1 == loginOption ? voucher : ''),
    $.ajax({
      type: 'POST',
      url: '/login',
      data: {
        username: voucher,
        password: _0x409f65,
      },
      success: function (_0x327d93) {
        location.reload()
      },
    }),
    false
  )
}
function doLogin() {
  var _0x3f4b5b,
    _0x4991f8 = $('#nouptime').val()
  return (
    (_0x3f4b5b = 1 == loginOption ? _0x4991f8 : ''),
    $.ajax({
      type: 'POST',
      url: '/login',
      data: {
        username: _0x4991f8,
        password: _0x3f4b5b,
      },
      success: function (_0x5a4964) {
        location.reload()
      },
    }),
    false
  )
}
function doLoginMember() {
  return (
    (document.sendin.username.value = document.login.username.value),
    (document.sendin.password.value = document.login.password.value),
    document.sendin.submit(),
    false
  )
}
function doConnect() {
  var _0x555657,
    _0x54bdb4 = $('#username').val()
  return (
    (_0x555657 = 1 == loginOption ? _0x54bdb4 : ''),
    '' != _0x54bdb4
      ? $.ajax({
          type: 'POST',
          url: '/login',
          data: {
            username: _0x54bdb4,
            password: _0x555657,
          },
          success: function (_0x1eeee6) {
            getStatus()
          },
        })
      : toastr.error('voucher is invalid!', 'Error', {}),
    false
  )
}
function getStatus() {
  $.ajax({
    type: 'GET',
    url: '/status',
    success: function (_0x4d8b8b) {
      0 < parseInt(_0x4d8b8b)
        ? (toastr.success(
            'Voucher code ' + $('#username').val() + ' successfully redeemed!',
            '',
            {
              positionClass: 'toast-top-right',
              closeButton: false,
              timeOut: '2000',
            }
          ),
          setTimeout(function () {
            location.reload()
          }, 1000))
        : toastr.error('voucher is invalid!', 'Error', {})
    },
  })
}
function forceLogin() {
  $('#insertCoinModal').modal('hide')
  toastr.success('Successfully claim your time!', '', {
    positionClass: 'toast-top-right',
    closeButton: false,
    timeOut: '2000',
  })
  setTimeout(function () {
    '0' == sessiontime
      ? newLogin()
      : $.ajax({
          type: 'POST',
          url: '/logout',
          data: 'erase-cookie=false',
          success: function (_0x4a28fb) {
            setTimeout(function () {
              doLogin()
            }, 1000)
          },
        })
  }, 1000)
}
function fetchVoucher() {
  $.ajax({
    type: 'GET',
    url: '/data/' + macNoColon + '.txt?query=' + new Date().getTime(),
    success: function (_0xea3776) {
      var _0x125afb = _0xea3776.split('#'),
        _0x1448f4 = _0x125afb[0]
      $('#username').val(_0x1448f4)
    },
    error: function (_0x48aa3d) {
      $('#username').val('')
    },
  })
}
function fetchValidity(_0x526a9a) {
  if (_0x526a9a > 5) {
    fallbackValidity()
    return
  }
  $.ajax({
    type: 'GET',
    url: '/data/' + macNoColon + '.txt?query=' + new Date().getTime(),
    success: function (_0x2d94e5) {
      const _0x457d1d = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ]
      if (_0x2d94e5.length > 50) {
        setTimeout(function () {
          fetchValidity(_0x526a9a++)
        }, 1000)
        return
      }
      var _0x9f790c = _0x2d94e5.split('#'),
        _0x3d6295 = _0x9f790c[0],
        _0xddc67e = _0x9f790c[1],
        _0x4a36c9 = null
      if (_0xddc67e.length > 15) {
        _0x4a36c9 = _0xddc67e
      } else {
        if (_0xddc67e.length > 8) {
          var _0x2ecd43 = _0xddc67e.split(' '),
            _0x39e1c6 = new Date().getFullYear()
          _0x4a36c9 = _0x2ecd43[0] + '/' + _0x39e1c6 + ' ' + _0x2ecd43[1]
        } else {
          if (_0xddc67e.length == 0) {
            _0x4a36c9 = null
          } else {
            var _0x525774 = new Date(),
              _0xef4e48 = _0x457d1d[_0x525774.getMonth()],
              _0x2b7a9e = ('0' + _0x525774.getDate()).slice(-2),
              _0x39e1c6 = _0x525774.getFullYear()
            _0x4a36c9 =
              _0xef4e48 + '/' + _0x2b7a9e + '/' + _0x39e1c6 + ' ' + _0xddc67e
          }
        }
      }
      _0x4a36c9 != null
        ? $('#exp').html(_0x4a36c9)
        : $('#exp').html('Not Available')
      $('#user').val(_0x3d6295)
      '0' == sessiontime &&
        ($('#rtime').addClass('paused'),
        $('#hideshow4').show(),
        $('#pauseTimeBtn').html('Resume Time'),
        $('#pauseTimeBtn').click(function (_0x1c997d) {
          doResumefix()
        }))
      $('#userpass').val(_0x3d6295)
    },
    error: function (_0xa31580) {
      fallbackValidity()
    },
  })
}
function fallbackValidity() {
  var _0xe3bba2 = getStorageValue(voucher + 'validity')
  if (_0xe3bba2 != null) {
    var _0x8a0d68 = new Date(),
      _0x529b9c = new Date(parseInt(_0xe3bba2))
    _0x529b9c.getTime() < _0x8a0d68.getTime()
      ? (removeStorageValue(voucher + 'validity'),
        removeStorageValue(voucher + 'tempValidity'),
        $('#exp').html('Not Available'))
      : $('#exp').html(_0x529b9c.toLocaleString())
  } else {
    $('#exp').html('Not Available')
  }
}
function replaceAll(_0x20d7f1, _0x4a406e) {
  var _0xf82b8e = _0x20d7f1
  for (; 0 < _0xf82b8e.indexOf(_0x4a406e); ) {
    _0xf82b8e = _0xf82b8e.replace(_0x4a406e, '')
  }
  return _0xf82b8e
}
function spaceAll(_0x37f5c5, _0xad82e0) {
  var _0x2ec0fc = _0x37f5c5
  for (; 0 < _0x2ec0fc.indexOf(_0xad82e0); ) {
    _0x2ec0fc = _0x2ec0fc.replace(_0xad82e0, ' ')
  }
  return _0x2ec0fc
}
$(document).ready(function () {
  rewardPoints
    ? $.ajax({
        type: 'GET',
        url: '/data/' + macNoColon + '_RP.txt?query=' + new Date().getTime(),
        success: function (_0x2ce024) {
          var _0x4644c4 = _0x2ce024.split(','),
            _0x6a9875 = _0x4644c4[0],
            _0x4129ac = _0x6a9875 / minptsAmt
          _0x4129ac < minpts && (loaddel = 300)
          $('#rpnt').html('<i class="fa fa-spinner fa-spin"></i> Updating')
          $('#rewardBtn').html(
            '<i class="fa fa-spinner fa-spin"></i> Updating Reward'
          )
          setTimeout(function () {
            rewardAction()
            $('#rewardBtn').html('Check Reward')
            $('#rpnt').html(_0x4129ac + ' pts')
          }, loaddel)
        },
      })
    : $('#rpnt').html('0 pts')
  netStatus()
  $('#exp').html('<i class="fa fa-spinner fa-spin"></i> Updating')
  setTimeout(function () {
    fetchValidity(1)
  }, 4000)
  $('#username').click(function (_0x59f6f0) {
    insertingCoin = true
  })
  $('#eloadHeader').html(footerText + ' - Eloading')
  $('#minpts').html(minpts)
  $('#minptsAmt').html(minptsAmt)
  $('#footerText').html(footerText)
  $('#headerText').html(headerText)
  replaceAll(mac, ':')
  $('#userpass').val()
  var _0x17efb7 = sessiontime
  $('#user').val()
  ;('0' == _0x17efb7 ||
    ('' == _0x17efb7 &&
      $('#loaderDiv').html(
        "<div class='spinner text-success'><center><b>Device Checking! Please Wait.</b></center></div>"
      )),
  $('#insertCoinModal').on('hidden.bs.modal', function () {
    clearInterval(timer)
    timer = null
    insertingCoin = false
    insertcoinbg.pause()
    ;(insertcoinbg.currentTime = 0) == totalCoinReceived &&
      $.ajax({
        type: 'POST',
        url: 'http://' + vendorIpAddress + '/cancelTopUp',
        data: 'voucher=' + voucher + '&mac=' + mac,
        success: function (_0x39814b) {},
        error: function (_0x8126fb, _0x1bae40) {},
      })
  }),
  $('#new').on('hidden.bs.modal', function () {
    insertingCoin = false
  })) &&
    ((vendorIpAddress = vendoIp),
    $('#vendoselect').click(function (_0x2cb150) {
      $('#vendoselect').prop('disabled', true)
      $('#done-paying').html('Cancel')
      insertAction()
    }))
  if ('0' != _0x17efb7) {
    $('#vouLoginBtn').click(function (_0xd0ae36) {
      voucherAction()
    })
    $('#username').prop('disabled', false)
    $('#username').attr('placeholder', 'Enter Voucher here...')
    setStorageValue('activeVoucher', nouptime)
    setStorageValue('activeMac', $('#device-mac').html())
    $('#pauseTimeBtn').html('Pause Time')
    $('#hideshow4').show()
    $('#pauseTimeBtn').click(function (_0x5e7955) {
      pause()
    })
    $('#rtime').addClass('text-primary')
    $('#status').html(
      '<span class="text-success"><i class="fa fa-connected text-success"></i> Connected</span>'
    )
    !showPauseTime && $('#pauseTimeBtn').hide()
    $('#remainTime').html(
      '<div class="spinner-border text-primary" role="status"> <span class="sr-only">Loading...</span></div>'
    )
    window.setInterval(function () {
      !isPaused &&
        (_0x17efb7--, $('#remainTime').html(secondsToDhms(_0x17efb7)))
      _0x17efb7 <= 0 && timeReached()
    }, 1000)
    if (pausetimeLimiter) {
      var _0x23b54b = pausetimeLimit - getStorageValue('pausetimeLimit')
      _0x23b54b <= 0 &&
        ($('#pauseTimeBtn').addClass('hide'),
        $('#pauseTimeBtnExp').removeClass('hide'),
        $('#pauseTimeBtnExp').attr('disabled', true),
        $('#pauseTimeBtnExp').html('Pause Time (<b>0</b>)'))
      $('#pauseTimeBtn').html('Pause Time (<b>' + _0x23b54b + '</b>)')
    } else {
      $('#pauseTimeBtn').html('Pause Time')
    }
  } else {
    isPaused &&
      ($('#voucherCode').hide(),
      $('#rewardBtn').hide(),
      $('#movieBtn').hide(),
      $('#vendoselect').hide(),
      $('#pauseTimeBtn').hide(),
      $('#ExP').hide(),
      $('#hideshow').hide(),
      $('#hideshow3').hide(),
      $('#hideshow4').hide(),
      $('#rtime').addClass('text-primary'),
      $('#rwrd').hide(),
      $('#timesign').html('Remaining Time:'),
      $('#status').html(
        '<span class="text-success"><i class="fa fa-connected text-success"></i> Connected</span>'
      ),
      $('#remainTime').html(
        '<div class="spinner-border text-primary" role="status"> <span class="sr-only">Loading...</span></div>'
      ))
  }
  $('#vendoselect').css('display', '')
  $('#pauseTimeBtn').css('display', '')
  var _0x3e178c = new Date(),
    _0x1ba975 = _0x3e178c.getMonth() + 1
  _0x1ba975 == 12 &&
    $('body').flurry({
      character: '.`*',
      color: ['#FFFFFF', '#FBFBFB'],
      speed: 3000,
      height: 800,
      frequency: 60,
      small: 20,
      large: 40,
      wind: 200,
      windVariance: 100,
      opacityEasing: 'cubic-bezier(1,0,.96,.9)',
    })
  !rewardPoints && ($('#rewardBtn').hide(), $('#hideshow3').hide())
  !streamMovie && ($('#movieBtn').hide(), $('#hideshow4').hide())
})
'' == nouptime && getRemainTime(0)
var timer = null
function setStorageValue(_0x485350, _0x1531c5) {
  null != localStorage && localStorage.setItem(_0x485350, _0x1531c5)
}
function removeStorageValue(_0x5358ef) {
  null != localStorage && localStorage.removeItem(_0x5358ef)
}
function getStorageValue(_0x3095ff) {
  if (null != localStorage) {
    return localStorage.getItem(_0x3095ff)
  }
}
function newLogin() {
  location.reload()
}
function notifyCoinSlotError(_0x3323ee) {
  toastr.error(errorCodeMap[_0x3323ee])
}
function notifyCoinSlotInfo(_0xeef21f) {
  toastr.info(errorCodeMap[_0xeef21f])
}
function insertAction() {
  $('#insertCoinModal').removeData('modal')
  if (topupMode == TOPUP_ELOAD) {
    topUpEload()
  } else {
    return callTopupAPI((totalCoinReceived = 0)), false
  }
}
function callTopupAPI(_0x2ffd77) {
  $('#totalTimeDiv').html(
    '<div><i class="fa fa-clock-o"></i>Time:<span id="totalTime"> -- </div>'
  )
  var _0x5f272d = sessiontime,
    _0x188e1d = $('#user').val(),
    _0x1f941e = getStorageValue('activeVoucher')
  voucher =
    '0' == _0x5f272d
      ? '' == _0x188e1d && null == _0x1f941e
        ? ((_0x18cae1 = replaceAll(mac, ':')),
          $('#user').val(_0x18cae1),
          _0x18cae1)
        : null != _0x1f941e
        ? getStorageValue('activeVoucher')
        : $('#user').val()
      : $('#nouptime').val()
  var _0x18cae1 = ''
  ;(uIp === 'undefined'
    ? 'undefined'
    : uIp !== 'undefined' && '0' == _0x5f272d) &&
    (_0x18cae1 = '&ipAddress=' + uIp)
  extendTimeCriteria = null != _0x1f941e ? '&extendTime=1' : '&extendTime=0'
  setStorageValue('extendTime', extendTimeCriteria)
  $.ajax({
    type: 'POST',
    url: 'http://' + vendorIpAddress + '/topUp',
    data: 'voucher=' + voucher + '&mac=' + mac + _0x18cae1 + extendTimeCriteria,
    success: function (_0x5b69f7) {
      'true' == _0x5b69f7.status
        ? ($('#insertCoinModal').modal('show'),
          (voucher = _0x5b69f7.voucher),
          (insertingCoin = true),
          null == timer && (timer = setInterval(checkCoin, 1000)),
          insertcoinbg.play())
        : (notifyCoinSlotError(_0x5b69f7.errorCode),
          clearInterval(timer),
          (timer = null))
    },
    error: function (_0x51ddb8, _0x2e39f2) {
      setTimeout(function () {
        _0x2ffd77 < 2
          ? callTopupAPI(_0x2ffd77 + 1)
          : toastr.error(
              'Coin slot is not available as of the moment, Please try again later!'
            )
      }, 1000)
    },
  })
}
function checkCoin() {
  $.ajax({
    type: 'POST',
    url: 'http://' + vendorIpAddress + '/checkCoin',
    data: 'voucher=' + voucher,
    success: function (_0x42ac0b) {
      var _0x50d450, _0xf475e1, _0x2c6081
      _0x2c6081 = getStorageValue('extendTime')
      _0x42ac0b.status == 'true'
        ? ((totalCoinReceived = parseInt(_0x42ac0b.totalCoin)),
          $('#done-paying').attr('disabled', true),
          setTimeout(function () {
            $('#done-paying').attr('disabled', false)
            $('#totalCoin').html('&#x20B1;' + _0x42ac0b.totalCoin + '.00')
            $('#totalTime').html(credits(parseInt(_0x42ac0b.timeAdded)))
            $('#totalVoucher').html(credits(parseInt(_0x42ac0b.timeAdded)))
            toastr.success(
              '&#x20B1;' + _0x42ac0b.newCoin + '.00 was inserted!',
              '',
              { closeButton: false }
            )
            coinCount.play()
            pausetimeLimiter && setStorageValue('pausetimeLimit', 0)
          }, 200))
        : !(_0x42ac0b.errorCode == 'coin.is.reading') &&
          ('coin.not.inserted' == _0x42ac0b.errorCode
            ? ((_0x50d450 = parseInt(parseInt(_0x42ac0b.remainTime) / 1000)),
              (_0xf475e1 = parseFloat(_0x42ac0b.waitTime)),
              (_0xf475e1 = parseInt(((1000 * _0x50d450) / _0xf475e1) * 100)),
              0 < (totalCoinReceived = parseInt(_0x42ac0b.totalCoin)) &&
                $('#done-paying').html('Done Paying'),
              0 == _0x50d450
                ? ($('#insertCoinModal').modal('hide'),
                  insertcoinbg.pause(),
                  (insertcoinbg.currentTime = 0) < totalCoinReceived
                    ? forceLogin()
                    : (toastr.error('Coin slot expired!'),
                      $('#vendoselect').prop('disabled', false)))
                : ((totalCoinReceived = parseInt(_0x42ac0b.totalCoin)),
                  $('#totalCoin').html(
                    '&#x20B1;' + _0x42ac0b.totalCoin + '.00'
                  ),
                  $('#totalData').html(_0x42ac0b.data),
                  $('#totalTime').html(credits(parseInt(_0x42ac0b.timeAdded))),
                  $('#totalVoucher').html(
                    credits(parseInt(_0x42ac0b.timeAdded))
                  ),
                  $('#progressDiv').attr('style', 'width:' + _0xf475e1 + '%'),
                  $('#waitTimer').html(_0x50d450)))
            : _0x42ac0b.errorCode == 'coinslot.busy'
            ? (insertcoinbg.pause(),
              (insertcoinbg.currentTime = 0),
              clearInterval(timer),
              $('#insertCoinModal').modal('hide'),
              $('#vendoselect').prop('disabled', false),
              0 == totalCoinReceived
                ? toastr.error('Coinslot was cancelled!')
                : forceLogin())
            : (notifyCoinSlotError(_0x42ac0b.errorCode), clearInterval(timer)))
    },
    error: function (_0x3337b1, _0xb979f0) {
      console.log('error!!!')
    },
  })
}
function convertVoucherAction() {
  var _0xe89e23 = $('#username').val()
  _0xe89e23 != ''
    ? ((voucherToConvert = _0xe89e23),
      $('#convertBtn').prop('disabled', true),
      $.ajax({
        type: 'POST',
        url: 'http://' + vendorIpAddress + '/convertVoucher',
        data: 'voucher=' + voucher + '&convertVoucher=' + voucherToConvert,
        success: function (_0x305471) {
          _0x305471.status == 'true'
            ? toastr.success(
                'Voucher ' + voucherToConvert + ' successfully converted!',
                '',
                {
                  positionClass: 'toast-top-right',
                  closeButton: false,
                  timeOut: '500',
                }
              )
            : (toastr.error('voucher is invalid!', 'Error', {}),
              $('#convertBtn').prop('disabled', false))
          $('#convertVoucherCode').val('')
          $('#convertBtn').prop('disabled', false)
          voucherToConvert = ''
        },
        error: function () {
          toastr.error('voucher is invalid!', 'Error', {})
          $('#convertVoucherCode').val('')
          $('#convertBtn').prop('disabled', false)
          voucherToConvert = ''
        },
      }))
    : notifyCoinSlotInfo('convertVoucher.empty')
}
function insertCoinhidden() {
  clearInterval(timer)
  timer = null
  insertingCoin = false
  insertcoinbg.pause()
  ;(insertcoinbg.currentTime = 0) == totalCoinReceived &&
    $.ajax({
      type: 'POST',
      url: 'http://' + vendorIpAddress + '/cancelTopUp',
      data: 'voucher=' + voucher + '&mac=' + mac,
      success: function (_0x4814b7) {},
      error: function (_0x358804, _0x4dd7b2) {},
    })
}
function convert() {
  var _0x858d49 = $('#username').val()
  '' != _0x858d49
    ? ((voucherToConvert = _0x858d49),
      $.ajax({
        type: 'POST',
        url: 'http://' + vendorIpAddress + '/convertVoucher',
        data: 'voucher=' + voucher + '&convertVoucher=' + voucherToConvert,
        success: function (_0x5e4500) {
          'true' == _0x5e4500.status
            ? (pausetimeLimiter && setStorageValue('pausetimeLimit', 0),
              toastr.success(
                'Voucher code ' + voucherToConvert + ' successfully redeemed!',
                '',
                {
                  positionClass: 'toast-top-right',
                  closeButton: false,
                  timeOut: '2000',
                }
              ),
              null == timer && (timer = setInterval(checkVoucher, 1000)))
            : (insertCoinhidden(),
              toastr.error('voucher is invalid!', 'Error', {}))
          voucherToConvert = ''
        },
        error: function () {
          insertCoinhidden()
          toastr.error('voucher is invalid!', 'Error', {})
          voucherToConvert = ''
        },
      }))
    : (insertCoinhidden(), toastr.error('voucher is invalid!', 'Error', {}))
}
function voucherAction() {
  if ('' != $('#username').val()) {
    return callTopupAPIVoucher((totalCoinReceived = 0)), false
  }
  toastr.error('voucher is invalid!', 'Error', {})
}
function callTopupAPIVoucher(_0x4bbcb1) {
  var _0x115430 = sessiontime,
    _0x5492c3 = $('#userpass').val()
  r = getStorageValue('activeVoucher')
  voucher =
    '0' == _0x115430
      ? '' == _0x5492c3 && null == r
        ? ((_0x35dc2d = replaceAll(mac, ':')),
          $('#userpass').val(_0x35dc2d),
          _0x35dc2d)
        : null != r
        ? getStorageValue('activeVoucher')
        : $('#userpass').val()
      : $('#nouptime').val()
  var _0x35dc2d = ''
  ;(uIp === 'undefined'
    ? 'undefined'
    : uIp !== 'undefined' && '0' == _0x115430) &&
    (_0x35dc2d = '&ipAddress=' + uIp)
  extendTimeCriteria =
    '' != _0x5492c3 || null != r ? '&extendTime=1' : '&extendTime=0'
  $.ajax({
    type: 'POST',
    url: 'http://' + vendorIpAddress + '/topUp',
    data: 'voucher=' + voucher + '&mac=' + mac + _0x35dc2d + extendTimeCriteria,
    success: function (_0x3df0f1) {
      'true' == _0x3df0f1.status
        ? ((voucher = _0x3df0f1.voucher), (insertingCoin = true), convert())
        : (notifyCoinSlotError(_0x3df0f1.errorCode),
          clearInterval(timer),
          (timer = null))
    },
    error: function (_0x158fac, _0x311c8e) {
      setTimeout(function () {
        _0x4bbcb1 < 2
          ? callTopupAPIVoucher(_0x4bbcb1 + 1)
          : toastr.error(
              'Voucher is not available as of the moment,  Please try again later!'
            )
      }, 1000)
    },
  })
}
function checkVoucher() {
  $.ajax({
    type: 'POST',
    url: 'http://' + vendorIpAddress + '/checkCoin',
    data: 'voucher=' + voucher,
    success: function (_0x438ed9) {
      _0x438ed9.status == 'true'
        ? ((totalCoinReceived = parseInt(_0x438ed9.totalCoin)),
          $('#done-paying').click())
        : 'coinslot.busy' == _0x438ed9.errorCode
        ? (clearInterval(timer),
          insertCoinhidden(),
          0 < totalCoinReceived && forceLogin())
        : clearInterval(timer)
    },
    error: function (_0x24fec0, _0x35a3b8) {
      console.log('error!!!')
    },
  })
}
function secondsToDhms(_0x5687a3) {
  _0x5687a3 = Number(_0x5687a3)
  var _0x1c6b7c = Math.floor(_0x5687a3 / 86400),
    _0x2ae953 = Math.floor((_0x5687a3 % 86400) / 3600),
    _0x50345a = Math.floor((_0x5687a3 % 3600) / 60),
    _0x1c5989 = Math.floor(_0x5687a3 % 60),
    _0x25a87f =
      _0x1c6b7c > 0
        ? _0x1c6b7c +
          (_0x2ae953 >= 1
            ? "<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> D. </span>"
            : "<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> D. </span>0<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> HR. </span>")
        : '',
    _0xa82a8 =
      _0x2ae953 > 0
        ? _0x2ae953 +
          (_0x2ae953 == 1
            ? "<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> HR. </span>"
            : "<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> HR. </span>")
        : '',
    _0x8b6104 =
      _0x50345a > 0
        ? _0x50345a +
          (_0x50345a == 1
            ? "<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> MIN. </span>"
            : "<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> MIN. </span>")
        : "0<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> MIN. </span>",
    _0x3fd056 = _0x1c5989 > 0 ? _0x1c5989 + (_0x1c5989 == 1 ? '' : '') : '0'
  return (
    _0x25a87f +
    "<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> </span>" +
    _0xa82a8 +
    "<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> </span>" +
    _0x8b6104 +
    "<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> </span>" +
    _0x3fd056 +
    "<span style='font-family:RobotoReg;font-weight:400;font-size:50.666%'> SEC</span>"
  )
}
function credits(_0x56910f) {
  _0x56910f = Number(_0x56910f)
  var _0x266374 = Math.floor(_0x56910f / 86400),
    _0xd445c5 = Math.floor((_0x56910f % 86400) / 3600),
    _0x3523b3 = Math.floor((_0x56910f % 3600) / 60),
    _0x49f366 = _0x266374 > 0 ? _0x266374 + (_0x266374 == 1 ? 'd' : 'd') : '',
    _0x1e3a43 = _0xd445c5 > 0 ? _0xd445c5 + (_0xd445c5 == 1 ? 'h' : 'h') : '',
    _0x2284c6 = _0x3523b3 > 0 ? _0x3523b3 + (_0x3523b3 == 1 ? '' : '') : '0'
  return _0x49f366 + ' ' + _0x1e3a43 + ' ' + _0x2284c6 + 'm'
}
null == voucher && (voucher = '')
'' != voucher && $('#user').val(voucher)
$('#done-paying').click(function (_0xd50ec0) {
  clearInterval(timer)
  timer = null
  insertcoinbg.pause()
  $('.btn-spinner').attr('disabled', true)
  ;(insertcoinbg.currentTime = 0) < totalCoinReceived
    ? ($('.btn-spinner').html('Done Paying'),
      $('.btn-spinner').html(
        '<i class="fa fa-spinner fa-spin"></i> Done Paying'
      ),
      setTimeout(function () {
        $.ajax({
          type: 'POST',
          url: 'http://' + vendorIpAddress + '/useVoucher',
          data: 'voucher=' + voucher,
          beforeSend: function () {},
          success: function (_0x4d6f40) {
            totalCoinReceived = 0
            _0x4d6f40.status == 'true'
              ? forceLogin()
              : notifyCoinSlotError(_0x4d6f40.errorCode)
          },
          error: function (_0x5f0e80, _0x683df0) {
            forceLogin()
          },
        })
        $('#insertCoinModal').modal('hide')
        $('.btn-spinner').attr('disabled', false)
        $('#vendoselect').prop('disabled', false)
      }, 300))
    : ($('.btn-spinner').html('<i class="fa fa-spinner fa-spin"></i> Cancel'),
      setTimeout(function () {
        $('#insertCoinModal').modal('hide')
        $('.btn-spinner').attr('disabled', false)
        $('#vendoselect').prop('disabled', false)
      }, 300))
})
$('#promoRateBtn').click(function (_0x2bf278) {
  $.ajax({
    type: 'GET',
    url: 'http://' + vendorIpAddress + '/getRates',
    crossOrigin: true,
    contentType: 'text/plain',
    success: function (_0x52be0d) {
      $('#promoRatesModal').modal('show')
      var _0x545a26 = _0x52be0d.split('|'),
        _0x43bbd0 = ''
      _0x43bbd0 = _0x43bbd0 + "<table style='width:100%';>"
      _0x43bbd0 = _0x43bbd0 + "<tr class='thead-dark' align='center'>"
      _0x43bbd0 = _0x43bbd0 + '<th>Amount</th>'
      _0x43bbd0 = _0x43bbd0 + '<th>Time</th>'
      _0x43bbd0 = _0x43bbd0 + '<th>Validity</th>'
      _0x43bbd0 = _0x43bbd0 + '</tr>'
      var _0x2cb105 = ''
      _0x2cb105 = _0x2cb105 + "<table style='width:100%';>"
      _0x2cb105 = _0x2cb105 + "<tr class='thead-dark' align='center'>"
      _0x2cb105 = _0x2cb105 + '<th>Amount</th>'
      _0x2cb105 = _0x2cb105 + '<th>Time</th>'
      _0x2cb105 = _0x2cb105 + '<th>Validity (Pause)</th>'
      _0x2cb105 = _0x2cb105 + '</tr>'
      for (r in _0x545a26) {
        var _0x3162ba = _0x545a26[r].split('#'),
          _0x6cc3bf = _0x3162ba[2],
          _0x3e55e9 = Math.floor(_0x6cc3bf / 1440),
          _0x428dbb = _0x6cc3bf % 1440,
          _0x1fa49a = Math.floor(_0x428dbb / 60),
          _0x48972b = _0x428dbb % 60,
          _0x3cc541 =
            _0x3e55e9 > 0 && _0x1fa49a == 0 && _0x48972b == 0
              ? (_0x3cc541 = _0x3e55e9 + 'd:0h:0m')
              : _0x3e55e9 > 0 && _0x1fa49a > 0 && _0x48972b == 0
              ? (_0x3cc541 = _0x3e55e9 + 'd:' + _0x1fa49a + 'h:0m')
              : _0x3e55e9 > 0 && _0x1fa49a == 0 && _0x48972b > 0
              ? (_0x3cc541 = _0x3e55e9 + 'd:0h:' + _0x48972b + 'm')
              : _0x3e55e9 > 0 && _0x1fa49a > 0 && _0x48972b > 0
              ? (_0x3cc541 =
                  _0x3e55e9 + 'd:' + _0x1fa49a + 'h:' + _0x48972b + 'm')
              : _0x3e55e9 == 0 && _0x1fa49a > 0 && _0x48972b == 0
              ? (_0x3cc541 = _0x1fa49a + 'h:0m')
              : _0x3e55e9 == 0 && _0x1fa49a > 0 && _0x48972b > 0
              ? (_0x3cc541 = _0x1fa49a + 'h:' + _0x48972b + 'm')
              : (_0x3cc541 = _0x48972b + 'm'),
          _0x27faea = _0x3162ba[3],
          _0x345108 = Math.floor(_0x27faea / 1440),
          _0x30aa5c = _0x27faea % 1440,
          _0x1cda9a = Math.floor(_0x30aa5c / 60),
          _0x479f00 = _0x30aa5c % 60,
          _0x213fc5 =
            _0x345108 > 0 && _0x1cda9a == 0 && _0x479f00 == 0
              ? (_0x213fc5 = _0x345108 + 'd')
              : _0x345108 > 0 && _0x1cda9a > 0 && _0x479f00 == 0
              ? (_0x213fc5 = _0x345108 + 'd:' + _0x1cda9a + 'h')
              : _0x345108 > 0 && _0x1cda9a == 0 && _0x479f00 > 0
              ? (_0x213fc5 = _0x345108 + 'd:' + _0x479f00 + 'm')
              : _0x345108 > 0 && _0x1cda9a > 0 && _0x479f00 > 0
              ? (_0x213fc5 =
                  _0x345108 + 'd:' + _0x1cda9a + 'h:' + _0x479f00 + 'm')
              : _0x345108 == 0 && _0x1cda9a > 0 && _0x479f00 == 0
              ? (_0x213fc5 = _0x1cda9a + 'h')
              : _0x345108 == 0 && _0x1cda9a > 0 && _0x479f00 > 0
              ? (_0x213fc5 = _0x1cda9a + 'h:' + _0x479f00 + 'm')
              : (_0x213fc5 = _0x479f00 + 'm')
        _0x43bbd0 = _0x43bbd0 + "<tr align='center'>"
        _0x43bbd0 = _0x43bbd0 + '<td>' + '&#x20B1;' + _0x3162ba[1] + '</td>'
        _0x43bbd0 = _0x43bbd0 + '<td>' + _0x3cc541 + '</td>'
        _0x43bbd0 = _0x43bbd0 + '<td>' + _0x213fc5 + '</td>'
        _0x43bbd0 = _0x43bbd0 + '</tr>'
        _0x2cb105 = _0x2cb105 + "<tr align='center'>"
        _0x2cb105 = _0x2cb105 + '<td>' + '&#8369;' + _0x3162ba[1] + '</td>'
        _0x2cb105 = _0x2cb105 + '<td>' + _0x3cc541 + '</td>'
        _0x2cb105 =
          _0x2cb105 + '<td>' + _0x213fc5 + ' (' + pausetimeLimit + ')' + '</td>'
        _0x2cb105 = _0x2cb105 + '</tr>'
      }
      _0x43bbd0 = _0x43bbd0 + '</table>'
      _0x2cb105 = _0x2cb105 + '</table>'
      !pausetimeLimiter
        ? $('#ratesBody').html(_0x43bbd0)
        : $('#ratesBody').html(_0x2cb105)
    },
    error: function (_0x51c30d, _0x3ecadf) {
      setTimeout(function () {
        retryCount < 2 && populatePromoRates(retryCount + 1)
      }, 1000)
    },
  })
})
jQuery(document).ready(function () {
  var _0x35da74 = document.getElementsByClassName('collapsible'),
    _0x507ee3
  for (_0x507ee3 = 0; _0x507ee3 < _0x35da74.length; _0x507ee3++) {
    _0x35da74[_0x507ee3].addEventListener('click', function () {
      this.classList.toggle('active')
      var _0x23e6f1 = this.nextElementSibling
      _0x23e6f1.style.display === 'block'
        ? (_0x23e6f1.style.display = 'none')
        : (_0x23e6f1.style.display = 'block')
    })
  }
})
function netStatus() {
  $.ajax({
    type: 'GET',
    url: '/data/NetStatus.txt?query=' + new Date().getTime(),
    success: function (_0x2a998b) {
      _0x2a998b.length == 7
        ? (setTimeout(function () {
            pause()
          }, 2000),
          setTimeout(function () {
            toastr.warning(
              'Please try again later.',
              'No Internet as of the moment!',
              { timeOut: 3000 }
            )
          }, 1000),
          $('.check-internet-status').html(
            "<div id='status'><span class='text-danger'><i class='fa fa-nonet text-danger'></i> No Internet</span></div>"
          ),
          $('.netstatus').html(
            "<div class='blink' style='color:#dc3545;text-transform: uppercase;'>Please try again later</div>"
          ),
          $('.netstatus').show(),
          $('#timesign').hide(),
          $('body').addClass('norefresh'),
          $('#pauseTimeBtn').prop('disabled', true),
          $('#pauseTimeBtnExp').prop('disabled', true),
          $('#movieBtn').prop('disabled', true),
          setStorageValue('pausetimeLimit', 1),
          $('#vendoselect').prop('disabled', true),
          $('#vouLoginBtn').prop('disabled', true),
          $('#new').prop('disabled', true),
          $('#rewardBtn').prop('disabled', true),
          $('#rewardBtn').html('Check Reward'))
        : ($('.netstatus').hide(),
          $('#timesign').show(),
          $('body').removeClass('norefresh'),
          $('#pauseTimeBtn').prop('disabled', false),
          $('#pauseTimeBtnExp').prop('disabled', false),
          $('#movieBtn').prop('disabled', false),
          $('#vendoselect').prop('disabled', false),
          $('#vouLoginBtn').prop('disabled', false),
          $('#new').prop('disabled', false),
          $('#rewardBtn').prop('disabled', false))
    },
  })
}
$('#rewardBtn').click(function (_0x3e74cd) {
  rewardAction()
  $('#rewardModal').modal('show')
})
$('#movieBtn').click(function (_0x4db2ca) {
  $('#movieModal').modal('show')
})
function lsadd2(_0x2b8037, _0x7521dd, _0x246888) {
  var _0xdeab09 = []
  _0xdeab09 = JSON.parse(localStorage.getItem(_0x2b8037)) || []
  var _0x5cc01d = JSON.parse(localStorage.getItem(_0x2b8037))
  if (localStorage.getItem(_0x2b8037) === null) {
    _0xdeab09.push(_0x7521dd)
    console.log(_0xdeab09)
    localStorage.setItem(_0x2b8037, JSON.stringify(_0xdeab09))
    process2('rv_vault')
  } else {
    if (_0x5cc01d.indexOf(_0x7521dd) == -1) {
      var _0x556f0e = _0x5cc01d.length
      _0x556f0e >= _0x246888
        ? (_0x5cc01d.splice(0, 1),
          localStorage.setItem(_0x2b8037, JSON.stringify(_0x5cc01d)),
          _0xdeab09.push(_0x7521dd))
        : (_0xdeab09.push(_0x7521dd),
          console.log(_0xdeab09),
          localStorage.setItem(_0x2b8037, JSON.stringify(_0xdeab09)))
      toastr.success(
        'Successfully converted ' +
          minpts +
          ' pts. to reward voucher ' +
          voucher +
          '!',
        '',
        {
          positionClass: 'toast-top-right',
          closeButton: false,
          timeOut: '2000',
        }
      )
      setTimeout(function () {
        location.reload()
      }, 4000)
    } else {
      console.log('its already added!')
    }
  }
}
function lsdel3(_0x34d9a8, _0x294cc6) {
  localStorage.setItem('activeVoucher', _0x294cc6)
  $('#username').val(_0x294cc6)
  var _0x43c44a = confirm('Apply reward voucher: ' + $('#username').val() + '?')
  if (_0x43c44a) {
    voucherAction()
    if (localStorage.getItem(_0x34d9a8) === null) {
      $('#rewardVoucher').html('local storage not saved yet...')
    } else {
      var _0xfa9e5a = JSON.parse(localStorage.getItem(_0x34d9a8)),
        _0x3463bc = _0xfa9e5a.indexOf(_0x294cc6)
      if (_0x3463bc == -1) {
      } else {
        _0xfa9e5a.splice(_0x3463bc, 1)
        localStorage.setItem(_0x34d9a8, JSON.stringify(_0xfa9e5a))
        process2('rv_vault')
      }
    }
    $('#rewardModal').modal('hide')
  } else {
    $('#rewardModal').modal('show')
    $('#username').val('')
  }
}
function lsdel4(_0x5696e6, _0xc25eb5) {
  localStorage.setItem('activeVoucher', _0xc25eb5)
  $('#username').val(_0xc25eb5)
  var _0x5993f7 = confirm(
    'Convert reward voucher ' + $('#username').val() + ' to coin?'
  )
  if (_0x5993f7) {
    convertVoucherAction()
    if (localStorage.getItem(_0x5696e6) === null) {
      $('#rewardVoucher').html('local storage not saved yet...')
    } else {
      var _0x5d7d19 = JSON.parse(localStorage.getItem(_0x5696e6)),
        _0x11e2fd = _0x5d7d19.indexOf(_0xc25eb5)
      if (_0x11e2fd == -1) {
      } else {
        _0x5d7d19.splice(_0x11e2fd, 1)
        localStorage.setItem(_0x5696e6, JSON.stringify(_0x5d7d19))
      }
    }
  } else {
    $('#insertCoinModal').modal('show')
    $('#username').val('')
  }
}
function process2(_0x58051f) {
  var _0x4f8e2f = JSON.parse(window.localStorage.getItem(_0x58051f))
  if (_0x4f8e2f !== 0) {
    var _0x3aa4a0 = 0,
      _0x21c4bb = _0x4f8e2f.length
    for (; _0x3aa4a0 < _0x21c4bb; _0x3aa4a0++) {
      $('#rewardVoucher').append(
        '<div style="padding:7px;margin-bottom:10px"><span>' +
          [_0x3aa4a0 + 1] +
          '. ' +
          _0x4f8e2f[_0x3aa4a0] +
          '</span><button style="margin-left:20px" class="btn btn-success" id="btn' +
          _0x4f8e2f[_0x3aa4a0] +
          '" type="button" onclick="lsdel3(\'rv_vault\',\'' +
          _0x4f8e2f[_0x3aa4a0] +
          '\');">Use</button></div>'
      )
      $('#userewardVoucher').append(
        '<div style="padding:7px;margin-bottom:10px"><span><i class="fa fa-gift" aria-hidden="true"></i> ' +
          _0x4f8e2f[_0x3aa4a0] +
          '</span><button style="margin-left:20px" class="btn btn-success" type="button" onclick="lsdel4(\'rv_vault\',\'' +
          _0x4f8e2f[_0x3aa4a0] +
          '\');">Use</button></div>'
      )
    }
  }
}
process2('rv_vault')
function rewardAction() {
  $.ajax({
    type: 'GET',
    url: '/data/' + macNoColon + '_RP.txt?query=' + new Date().getTime(),
    success: function (_0x5ecaf2) {
      var _0x20a972 = getStorageValue('rvcode'),
        _0x102226 = _0x5ecaf2.split(','),
        _0x22ed61 = _0x102226[0],
        _0x20ddd7 = _0x102226[1],
        _0x2586bb = _0x22ed61 / minptsAmt,
        _0xaf0a0 = 1 / minptsAmt
      _0x20ddd7 == _0x20a972
        ? ((voucher = 'empty'), $('#rewardModal').modal('show'))
        : (voucher = _0x20ddd7)
      voucher !== 'empty' &&
        (lsadd2('rv_vault', voucher), setStorageValue('rvcode', _0x20ddd7))
      $('#rpnt').html(_0x2586bb + ' pts')
      $('#rPoints').html(
        '<div align="center"><div class="rpointshead rpointsblue">&#x20B1;1.00 coin insert = ' +
          _0xaf0a0 +
          ' pts.</div><h2 class="rpointsbody rpointsbluebody"><b><i class="fa fa-star_empty" aria-hidden="true"></i> ' +
          _0x2586bb +
          '</b> pts.</h2><div class="rpointsfoot rpointsblue">' +
          minpts +
          ' pts. = &#x20B1;' +
          minptsAmt +
          '.00 reward voucher</div></div>'
      )
    },
    error: function () {
      var _0x2e2624 = 1 / minptsAmt
      $('#rpnt').html(0 + ' pts')
      $('#rPoints').html(
        '<div align="center"><div class="rpointshead rpointsred">&#x20B1;1.00 coin insert = ' +
          _0x2e2624 +
          ' pts.</div><h2 class="rpointsbody rpointsredbody"><b><i class="fa fa-star_empty" aria-hidden="true"></i> 0</b> pts.</h2><div class="rpointsfoot rpointsred">' +
          minpts +
          ' pts. = &#x20B1;' +
          minptsAmt +
          '.00 reward voucher</div></div>'
      )
    },
  })
}
