import { View, Text,Image, TextInput, TouchableOpacity, ScrollView} from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaView } from 'react-native-safe-area-context'
import { theme } from '../Theme'
import { CalendarDaysIcon, MapPinIcon, SparklesIcon } from "react-native-heroicons/solid"
import {debounce} from 'lodash'
import { fetchLocations, fetchWeatherForecast } from '../api/weather'
import * as Progress from 'react-native-progress'
import { getData, storeData } from '../async storage'
import { weatherImages } from '../constants'

const HomeScreen = () => {
  const[locations,setLocation]=useState([])
  const[loading,setLoading]=useState(false)
  const [find,toggleSearch]=useState(false)
  const[weather,setWeather]=useState({})
const handleChange=(value)=>{
if(value.length>2){
  fetchLocations({cityName:value}).then(data=>{
    setLocation(data)
  })
}
  }
  const handleDebounce=useCallback(debounce(handleChange,1200),[])


    const handleSearch=()=>{
toggleSearch(!find)
    }


  
     const handleLocation=(loc)=>{
       console.log('location',locations);
       setLocation([])
       toggleSearch(false)
       setLoading(true)
       fetchWeatherForecast({
        cityName:loc.name,
        days:'7'
       }).then(data=>{
         setWeather(data)
         setLoading(false)
         storeData('city',loc.name)
        })
    }
    useEffect(()=>{
fetchMyWeatherData()
    },[])

  const fetchMyWeatherData=async()=>{
    let myCity= await getData('city')
    let cityName='London'
    if (myCity) cityName=myCity
    
      fetchWeatherForecast({
        cityName:myCity,
        days:"7",
      }).then(data=>{setWeather(data)}).catch(error=>console.log(error))
    }
    const{current,location}=weather;
  return (
    <View className="flex-1 relative">
    <StatusBar/>
      <Image
      blurRadius={70}
        source={require('../assets/bg.png')}
        className="absolute h-full w-full"
      />
      {loading?(<View className="flex-1 items-center justify-center flex-row"><Progress.CircleSnail size={30} color={"#fff"}/></View>):(
        <SafeAreaView className="flex flex-1">
      <View style={{height:'7%'}} className="mx-4 relative 7-50">
        <View className="flex-row justify-end items-center rounded-full"
        style={{backgroundColor:find ? theme.bgWhite(0.3):'transparent'}}>
           {
            find&&(<TextInput
                onChangeText={handleDebounce}
                placeholder='Search city'
                placeholderTextColor='gray'
                className="pl-6 flex-1 h-10 text-base text-white"
            />)
           }
<TouchableOpacity
style={{backgroundColor:theme.bgWhite(0.3)}}
className="rounded-full p-3 m-1"
onPress={handleSearch}
>
<SparklesIcon   size={20} color='white'
/>
</TouchableOpacity>
 
        </View>
        {locations.length>0 && find?(
    <View
    className="absolute w-full bg-gray-300 top-16 rounded-3xl">
      {locations.map((loc,index)=>{
        let showBorder = index+1 != locations.length
        let borderClass=showBorder?'border-b-2 border-b-gray-400':''
        return(
          <TouchableOpacity
          onPress={()=>{
            handleLocation(loc)
          }}
          key={index}
          className={'flex-row items-center border-0 px-4 p-3 mb-1'+borderClass}>
          <MapPinIcon size={20} color='gray'/>
          <Text>{loc?.name} , {loc?.country}</Text>

          </TouchableOpacity>
        )
      })}
    </View>
  ):null}   
      </View>
      <View className="mx-4 flex justify-around flex-1 mb-2">
        <Text className="text-white text-center text-2xl font-bold">
     {location?.name}
        <Text className="text-lg font-semibold text-gray-300">    {location?.country}</Text>

        </Text>
        <View className='flex-row justify-center'>
    <Image source={weatherImages[current?.condition?.text || 'other']} className="h-20 w-20"/>
        
        </View>
        <View className="space-y-2"
        >
          <Text className="text-center font-bold text-white text-6xl ml-5">{current?.temp_c} &#176;</Text>
          <Text className="text-center  text-white text-xl tracking-widest">{current?.condition?.text}</Text>
        </View>
<View className="flex-row justify-between mx-4">
  <View className="flex-row space-x-2 items-center">
    <Image source={require('../assets/wind.png')} className="h-6 w-6"/>
    <Text className="text-white font-semibold text-base">
    {current?.wind_kph} km
    </Text>
  </View>
  <View className="flex-row space-x-2 items-center">
    <Image source={require('../assets/drop.png')} className="h-6 w-6"/>
    <Text className="text-white font-semibold text-base">
      {current?.humidity}%
    </Text>
  </View>
  <View className="flex-row space-x-2 items-center">
    <Image source={require('../assets/sun.png')} className="h-6 w-6"/>
    <Text className="text-white font-semibold text-base">
    {weather?.forecast?.forecastday[0]?.astro?.sunrise}
    </Text>
  </View>
</View>
</View>

<View className="mb-2 space-y-3">
  <View className="flex-row items-center mx-5 spacex-2">
    <CalendarDaysIcon size={22} color="white"/>
    <Text className="text-white text-base">Daily forcast</Text>
  </View>
  <ScrollView

  horizontal

  contentContainerStyle={{paddingHorizontal:15}}
  showsHorizontalScrollIndicator={false}
  >
{weather?.forecast?.forecastday?.map((item,index)=>{
  key={index}
  let date= new Date(item.date)
  let options={weekday:"long"}
  let dayName=date.toLocaleDateString('en-US',options)
  dayName=dayName.split(',')[0]

  return(
    <View
  className="flex justify-center items-center rounded-xl w-24 space-x-2 py-3 space-y-2 mr-4"
  style={{backgroundColor:theme.bgWhite(0.15)}}
  >
  <Image
   source={weatherImages[item?.day?.condition?.text || 'other']}
    className="w-11 h-11"
  />
<Text className="text-white text-xs">{dayName}</Text>
<Text className="text-white font-semibold text-xl">{item?.day?.avgtemp_c}&#176;</Text>
  </View>
  )
})}
  </ScrollView>
</View>
      </SafeAreaView>
      )}
      
   
    </View>
  )
}

export default HomeScreen