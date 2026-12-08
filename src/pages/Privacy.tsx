const Privacy: React.FC = (): React.JSX.Element => {
  return (
    <section className='w-700 m-auto max783:w-auto'>
      <div className='mb-5 min674:my-10'>
        <h2 className='text-2xl text-center'>Privacy statement</h2>
      </div>
      <p className='min674:text-xl leading-8 min674:leading-7'>
        OnlyReflections respects your privacy and is committed to protecting
        your personal information. This Privacy Statement outlines how we
        collect, use, and safeguard your data when you use our mobile
        application.
      </p>
      <hr className='h-px my-10 bg-gray-600 border-0' />
      <div className='mb-10'>
        <h3 className='text-lg text-spotBlue mb-2'>DATA COLLECTION</h3>
        <p className='text-md mb-4'>
          OnlyReflections does not ask for your name, email address or any other
          personal information, and it has no accounts. It shows no advertising
          and does not track you.
        </p>
        <p className='text-md mb-2'>
          To stay up to date, the app checks for updates with Expo, the service
          we use to deliver them. Each check sends:
        </p>
        <ul className='text-md list-disc pl-6'>
          <li>
            a random ID for this install of the app. It is made on your device,
            is not tied to you or your device's hardware, and changes if you
            reinstall the app;
          </li>
          <li>your device's IP address, as every internet request does;</li>
          <li>whether you use iOS or Android, and which version of the app;</li>
          <li>
            if an update stopped the app from starting, the error message and
            which updates failed.
          </li>
        </ul>
      </div>
      <div className='mb-10'>
        <h3 className='text-lg text-spotBlue mb-2'>DATA USAGE</h3>
        <p className='text-md'>
          The update check is used to deliver updates and fixes, to count how
          many installs run each version, and to tell us when an update stops
          the app from starting. We do not use it to identify you.
        </p>
      </div>
      <div className='mb-10'>
        <h3 className='text-lg text-spotBlue mb-2'>DATA SHARING</h3>
        <p className='text-md'>
          We do not sell, rent or share your information. Expo receives the
          update check described above as our service provider, and handles it
          only to deliver updates on our behalf. Expo's
          <a className='mx-1' href='https://expo.dev/privacy'>
            privacy policy
          </a>
          covers how it keeps that information.
        </p>
      </div>
      <div className='mb-10'>
        <h3 className='text-lg text-spotBlue mb-2'>CHANGES</h3>
        <p className='text-md'>
          We reserve the right to update this Privacy Statement from time to
          time. Any changes will be reflected on this page.
        </p>
      </div>
      <div className='mb-10'>
        <h3 className='text-lg text-spotBlue mb-2'>CONTACT US</h3>
        <p className='text-md mb-2'>
          If you have any questions or concerns regarding this Privacy Statement
          or the privacy practices of OnlyReflections, please contact us
          <a className='ml-1' href='mailto:onlyreflections@mikeparker.co.nz'>
            here
          </a>
          .
        </p>
        <p className='text-md'>
          By using OnlyReflections, you signify your acceptance of this Privacy
          Statement. If you do not agree to this Privacy Statement, please
          refrain from using our mobile application. Thank you for trusting
          OnlyReflections with your privacy.
        </p>
      </div>
    </section>
  );
};

export default Privacy;
