// إنشاء الخريطة

var map = L.map('map');

getUserLocation();
function getUserLocation(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(

            function(position){

                let lat = position.coords.latitude;

                let lng = position.coords.longitude;


                // تحريك الخريطة لموقع المستخدم

                map.setView([lat,lng],15);


                // Marker للمستخدم

                L.marker([lat,lng])

                .addTo(map)

                .bindPopup("موقعك الحالي")

                .openPopup();

            },

            function(){

                alert("فشل تحديد الموقع");

            }

        );

    }

}

// شكل الخريطة

L.tileLayer(

'https://tile.openstreetmap.org/{z}/{x}/{y}.png',

{

maxZoom:19,

attribution:'© OpenStreetMap'

}

).addTo(map);




// أيقونة الدبوس

var chargingIcon = L.icon({

    iconUrl:
    'https://cdn-icons-png.flaticon.com/512/684/684908.png',

    iconSize:[40,40]

});




// المحطات

const stations = [

    {

        name:"مدينة نصر",

        lat:30.0626,

        lng:31.2497

    },

    {

        name:"الزمالك",

        lat:30.0621,

        lng:31.2197

    },

    {

        name:"المعادي",

        lat:29.9602,

        lng:31.2569

    },

    {

        name:"التجمع",

        lat:30.0131,

        lng:31.4913

    },

    {

        name:"الشيخ زايد",

        lat:30.0130,

        lng:30.9754

    },

    {

        name:"أكتوبر",

        lat:29.9765,

        lng:30.9495

    }

];




// إضافة الدبابيس على الخريطة

stations.forEach(function(station){

    L.marker(

        [station.lat,station.lng],

        {icon:chargingIcon}

    )

    .addTo(map)

    .bindPopup(

        "<b>" + station.name + "</b>"

    );

});




// البحث

function searchStation(){

    let input = document

    .getElementById("searchInput")

    .value

    .toLowerCase()

    .trim();



    let found = false;



    stations.forEach(function(station){


        if(

            station.name

            .toLowerCase()

            .includes(input)

        ){


            found = true;



            // تحريك الخريطة

            map.setView(

                [station.lat,station.lng],

                15

            );



            // فتح Popup

            L.popup()

            .setLatLng([

                station.lat,

                station.lng

            ])

            .setContent(

                "<b>" + station.name + "</b>"

            )

            .openOn(map);

        }

    });



    if(!found){

        alert("المحطة غير موجودة");

    }

}navigator.geolocation.getCurrentPosition(

    function(position){

        userLat = position.coords.latitude;

        userLng = position.coords.longitude;


        // موقع المستخدم

        L.marker([userLat,userLng])

        .addTo(map)

        .bindPopup("موقعك الحالي")

        .openPopup();


        // تحريك الخريطة

        map.setView([userLat,userLng],13);

    }

);function findNearestStation(){


    let nearestStation = null;

    let shortestDistance = Infinity;


    stations.forEach(function(station){


        let distance = map.distance(

            [userLat,userLng],

            [station.lat,station.lng]

        );


        if(distance < shortestDistance){

            shortestDistance = distance;

            nearestStation = station;

        }

    });


    if(nearestStation){


        alert(

            "أقرب محطة هي: "

            + nearestStation.name

        );


        drawRoute(

            nearestStation.lat,

            nearestStation.lng

        );

    }

function drawRoute(lat,lng){


    // حذف الطريق القديم

    if(routingControl){

        map.removeControl(routingControl);

    }


    routingControl = L.Routing.control({

        waypoints:[

            L.latLng(userLat,userLng),

            L.latLng(lat,lng)

        ],

        routeWhileDragging:false,


        createMarker:function(){

            return null;

        }


    }).addTo(map);



    // عند انتهاء حساب الطريق

    routingControl.on(

        'routesfound',

        function(e){


            let routes = e.routes;


            let summary = routes[0].summary;


            // المسافة بالكيلومتر

            let distance = (

                summary.totalDistance / 1000

            ).toFixed(2);


            // الوقت بالدقائق

            let time = (

                summary.totalTime / 60

            ).toFixed(0);


            alert(

                "المسافة: "

                + distance +

                " كم\n\nمدة الوصول: "

                + time +

                " دقيقة"

            );

        }

    );

}