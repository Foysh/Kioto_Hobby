const CATS={cars:'Автомобили',air:'Авиация',mil:'Военная техника',moto:'Мототехника',coll:'Коллекционные',parts:'Краски и аксессуары'};
const P=`cars|24108|1:24|Mitsubishi GTO Twin Turbo
cars|24186|1:24|Porsche 911 GT1
cars|24345|1:24|Mercedes-AMG GT3
cars|24375|1:24|Mazda Savanna RX-7
cars|24078|1:24|Nissan Silvia K's
cars|24235|1:24|Austin Mini Cooper 1275S Mk.I
air|61119|1:48|Supermarine Spitfire Mk.I
air|61118|1:48|Grumman F-14D Tomcat
air|61117|1:48|Messerschmitt Bf109 G-6
air|61103|1:48|Mitsubishi A6M5/5a Zero (Zeke)
air|61113|1:48|Ilyushin Il-2 Shturmovik
air|61120|1:48|Lockheed P-38F/G Lightning
mil|35146|1:35|German Tiger I Late Version
mil|35360|1:35|U.S. Light Tank M3 Stuart Late Production
mil|35168|1:35|JGSDF Type 74 Tank Winter Version
mil|35251|1:35|M4A3 Sherman 105mm Howitzer
mil|35374|1:35|Panzerkampfwagen IV Ausf.F
mil|35345|1:35|Panther Ausf.D
moto|14144|1:12|Honda CB1000F
moto|14133|1:12|Yamaha YZF-R1M
moto|14130|1:12|Repsol Honda RC213V '14
moto|14138|1:12|Honda CBR1000RR-R Fireblade SP
moto|14121|1:12|Honda NSR500 '84
moto|14006|1:12|Honda CB750F
coll|25415|1:24|Citroën 2 CV (Limited Edition)
coll|14142|1:12|Honda Dax125 (Limited Edition)
coll|14014|1:12|Honda RS1000 Endurance Racer (Limited Edition)
parts|85008|—|TS-8 Italian Red (spray)
parts|85014|—|TS-14 Black (spray)
parts|85026|—|TS-26 Pure White (spray)
parts|85017|—|TS-17 Gloss Aluminum (spray)
parts|73004|—|Display Case C`.split('\n').map(l=>{const[c,id,s,n]=l.split('|');return{c,id,s,n}});
