import { View, Text, ScrollView, Image, TouchableOpacity, StatusBar } from 'react-native'
import React from 'react'

const DetailScreen = ({ route, navigation }: any) => {
  const { product } = route.params

  return (
    <View className='flex-1 bg-white'>
      <StatusBar barStyle='light-content' />
      
      {/* Header Image */}
      <View className='relative'>
        <Image 
          className='w-full h-72' 
          source={{ uri: product.image }} 
          resizeMode='cover' 
        />
      

        {/* Category Badge */}
        <View className='absolute bottom-4 left-4'>
          <View className='bg-white/95 rounded-full px-3 py-1.5'>
            <Text className='text-gray-600 text-xs font-medium tracking-wide uppercase'>
              {product.category}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
        <View className='px-5 pt-5 pb-8'>
          
          {/* Product Name */}
          <Text className='text-2xl font-semibold text-gray-900 mb-2'>
            {product.name}
          </Text>

          {/* Price */}
          <Text className='text-xl text-gray-900 mb-6'>
            ฿{product.price.toLocaleString()}
          </Text>

          {/* Divider */}
          <View className='h-px bg-gray-100 mb-6' />

          {/* Description */}
          <View className='mb-6'>
            <Text className='text-xs font-medium text-gray-400 uppercase tracking-wider mb-2'>
              รายละเอียด
            </Text>
            <Text className='text-gray-600 leading-6'>
              {product.description}
            </Text>
          </View>

          {/* Features */}
          <View className='mb-6'>
            <Text className='text-xs font-medium text-gray-400 uppercase tracking-wider mb-3'>
              สเปค
            </Text>
            <View className='space-y-2'>
              {product.features.map((feature: string, index: number) => (
                <View key={index} className='flex-row items-start'>
                  <View className='w-1 h-1 rounded-full bg-gray-400 mt-2 mr-3' />
                  <Text className='text-gray-600 flex-1'>{feature}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Stock */}
          <View className='flex-row items-center'>
            <View className={`w-2 h-2 rounded-full mr-2 ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
            <Text className='text-gray-500 text-sm'>
              {product.stock > 0 ? `มีสินค้า ${product.stock} ชิ้น` : 'สินค้าหมด'}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action */}
      <View className='px-5 py-4 border-t border-gray-100'>
        <TouchableOpacity 
          className='bg-gray-900 rounded-xl py-4 items-center'
          activeOpacity={0.8}
        >
          <Text className='text-white font-medium text-base'>
            เพิ่มลงตะกร้า
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default DetailScreen