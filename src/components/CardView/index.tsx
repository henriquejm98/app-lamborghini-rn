import React, { useEffect, useState } from 'react';
import { Button, Image, Text, View } from 'react-native';

import { styles } from './style';
import Logo from '../../../assets/logo.png'
import { CAR_ASSETS_BASE_URL } from '../../constants/car';
import BuyButton from '../BuyButton';
import { CarModel } from './props';
import { handleNextItem, handlePreviousItem, loadCarData } from './actions';

export default function CardView() {
    const [carData, setCarData] = useState<CarModel | null>(null)

    useEffect(() => {
        (async () => {
            await loadCarData(1, setCarData);
        })();
    }, []) //useEffect espera um callback e/ou um cleanup (passado como retorno dentro do callback), então para executar uma função assíncronamente, usamos uma IIFE

    const renderLogoBox = () => (
        <View style={styles.logoContainer}>
            <Image style={styles.imageLogo} source={Logo} />
        </View>
    )

    const renderCarDetails = () => (
        <View>
            <Text style={styles.carBrand}>Lamborghini</Text>
            <Text style={styles.carName}>{carData?.carName}</Text>
        </View>
    )

    const renderCarImage = () => (
        <Image source={{uri: `${CAR_ASSETS_BASE_URL + carData?.id}.png`}} style={styles.image} />
    )

    const renderPriceControls = () => (
        <View style={styles.priceLabelContainer}>
            <Button title='<' color='#01a6b3' onPress={() => handlePreviousItem(carData, setCarData)}/>
            <Text style={styles.priceLabel}>{carData?.price}</Text>
            <Button title='>' color='#01a6b3' onPress={() => handleNextItem(carData, setCarData)}/>
        </View>
    )
  return (
    <View style={styles.imageContainer}>
        {renderLogoBox()}
        <Divider />
        {renderCarDetails()}
        {renderCarImage()}
        <Divider />
        <BuyButton />
        {renderPriceControls()}
    </View>
  );
}

function Divider() {
    return (
        <View style={styles.dividerContainer}>
            <View style={styles.divider}></View>
        </View>
    )
}
