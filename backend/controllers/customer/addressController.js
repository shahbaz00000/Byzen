import Address from '../../models/addressModel.js';

export const addAddress = async (req, res, next) => {
    try {
        const { name, mobile, street, city, pincode, state, addressType } = req.body;
        const customerId = req.userId;

        if (!/^[0-9]{10}$/.test(mobile.trim())) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid 10-digit phone number",
            });
        }

        if (!/^[0-9]{6}$/.test(pincode.trim())) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid 6-digit PIN code",
            });
        }

        const newAddress = new Address({
            customer: customerId,
            name,
            mobile: mobile.trim(),
            street,
            city,
            pincode,
            state,
            addressType
        });
        await newAddress.save();
        res.status(201).json({ success: true, message: 'Address added successfully', address: newAddress });
    } catch (err) {
        next(err);
    }
};

export const getAddresses = async (req, res, next) => {
    try {
        const customerId = req.userId;
        const addresses = await Address.find({ customer: customerId });
        if (!addresses) {
            return res.status(404).json({ success: false, message: 'No addresses found' });
        }
        res.status(200).json({ success: true, message: 'Addresses found', addresses });
    } catch (err) {
        next(err);
    }
};

export const updateAddress = async (req, res, next) => {
    try {
        const { addressId } = req.params;
        const { name, mobile, street, city, pincode, state } = req.body;
        const customerId = req.userId;

        const updatedAddress = await Address.findOneAndUpdate(
            { _id: addressId, customer: customerId },
            { name, mobile, street, city, pincode, state },
            { new: true }
        );
        if (!updatedAddress) {
            return res.status(404).json({ success: false, message: 'Address not found' });
        }
        res.status(200).json({ success: true, message: 'Address updated successfully', address: updatedAddress });
    } catch (err) {
        next(err);
    }
};

export const deleteAddress = async (req, res, next) => {
    try {
        const { addressId } = req.params;
        const customerId = req.userId;

        const deletedAddress = await Address.findOneAndDelete({ _id: addressId, customer: customerId });
        if (!deletedAddress) {
            return res.status(404).json({ success: false, message: 'Address not found' });
        }
        res.status(200).json({ success: true, message: 'Address deleted successfully', address: deletedAddress });
    } catch (err) {
        next(err);
    }
};
