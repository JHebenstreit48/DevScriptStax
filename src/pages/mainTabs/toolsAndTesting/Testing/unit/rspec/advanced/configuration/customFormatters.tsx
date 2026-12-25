import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CustomFormatters = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/advanced/configuration/customFormatters';

  return (
    <>
      <PageLayout>
        <PageTitle title="Custom Formatters" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CustomFormatters;
