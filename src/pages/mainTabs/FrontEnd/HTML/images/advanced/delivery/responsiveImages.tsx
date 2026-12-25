import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ResponsiveImages = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/advanced/delivery/responsiveImages';

  return (
    <>
      <PageLayout>
        <PageTitle title="Responsive Images (srcset / sizes)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ResponsiveImages;
