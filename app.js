
'use strict';
const $ = id => document.getElementById(id);
const num = id => Number($(id).value);
const stats = entries => '<div class="stats">' + entries.map(([k,v]) =>
  '<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div>';
const table = (heads, rows) => '<div class="scroll"><table><thead><tr>'+
  heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
  rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
function refresh() {
  $('error').textContent='';
  try { render(); }
  catch(e) { $('result').replaceChildren(); $('error').textContent=e.message; }
}

function address(n) {
  return [24,16,8,0].map(b=>Math.floor(n/2**b)%256).join('.');
}
function subnet(ip,bits) {
  const parts=ip.trim().split('.');
  if(parts.length!==4 || parts.some(s=>! /^(0|[1-9]\d{0,2})$/.test(s)||+s>255))
    throw Error('Enter four decimal octets from 0 to 255 without leading zeros.');
  const value=parts.reduce((a,x)=>a*256+Number(x),0);
  const size=2**(32-bits), start=Math.floor(value/size)*size;
  return {value,size,start,end:start+size-1};
}
function render(){
  const bits=num('bits');
  $('prefix').textContent='/'+bits;
  $('next').disabled=true;
  const {value,size,start,end}=subnet($('ip').value,bits);
  const offset=size>2?1:0;
  const binary=value.toString(2).padStart(32,'0');
  const octets=[0,8,16,24].map(i=>'<code>'+binary.slice(i,i+8).split('').map((x,j)=>
    '<span style="color:'+(i+j<bits?'#175cc2':'#af4c09')+'">'+x+'</span>').join('')+'</code>');
  $('result').innerHTML='<h2>'+address(start)+'/'+bits+'</h2>'+
    stats([['Usable hosts',(size-offset*2).toLocaleString('en-US')],['Total addresses',size.toLocaleString('en-US')],['Host bits',32-bits]])+
    '<div class="row">'+octets.join(' ')+'</div><small>Blue = prefix · Orange = host</small>'+
    table(['Property','Address'],[['Subnet mask',address(2**32-size)],['First usable',address(start+offset)],
    ['Last usable',address(end-offset)],['Broadcast',offset?address(end):'None'],['Next subnet',end===2**32-1?'None':address(end+1)]])+
    '<small>'+(bits===31?'Point-to-point link (RFC 3021)':bits===32?'Single host route':'Block size = 2 to the power of '+(32-bits))+'</small>';
  $('next').disabled=end===2**32-1;
  $('next').onclick=()=>{$('ip').value=address(end+1);refresh()};
}
$('ip').oninput=$('bits').oninput=refresh;
$('reset').onclick=()=>{$('ip').value='192.168.10.142';$('bits').value=26;refresh()};

refresh();
